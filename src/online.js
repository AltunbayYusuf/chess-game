// Online spelen via Firebase Realtime Database. Wordt pas geladen als je online gaat.
import { getFire } from './firebase.js';
import { newCode, plyKey, readRoom, validCode } from './room.js';

let connection = null;

// Wie niet is ingelogd, speelt anoniem; je vrienden hebben dus geen account nodig.
export function connect() {
  connection ??= (async () => {
    const fire = await getFire();
    const user = fire.login.currentUser ?? (await fire.auth.signInAnonymously(fire.login)).user;
    let offset = 0; // verschil tussen de klok van de server en die van dit apparaat
    fire.onValue(fire.ref(fire.db, '.info/serverTimeOffset'), (snapshot) => { offset = snapshot.val() ?? 0; });
    return { ...fire, uid: user.uid, offset: () => offset };
  })();
  connection.catch(() => { connection = null; }); // volgende keer opnieuw proberen
  return connection;
}

// Eén partij. onChange krijgt de nieuwe stand, telkens als er iets verandert.
class Room {
  #fire;
  #stop = [];

  constructor(fire, code, you) {
    this.#fire = fire;
    this.you = you;
    this.code = code;
  }

  get #path() { return `rooms/${this.code}`; }
  #ref(path) { return this.#fire.ref(this.#fire.db, `${this.#path}/${path}`); }
  offset() { return this.#fire.offset(); }

  listen(you, onChange) {
    const { onValue, ref, db, onDisconnect, set } = this.#fire;
    this.#stop.push(onValue(ref(db, this.#path), (snapshot) => {
      if (snapshot.exists()) onChange(readRoom(snapshot.val(), this.#fire.uid));
    }));
    if (!you) return; // wie meekijkt, laat geen spoor na
    // Laat zien of je verbonden bent, ook als je verbinding plots wegvalt.
    this.#stop.push(onValue(ref(db, '.info/connected'), (snapshot) => {
      if (!snapshot.val()) return;
      const here = this.#ref(`here/${you}`);
      onDisconnect(here).set(false).then(() => set(here, true)).catch(() => {});
    }));
  }

  leave() {
    for (const stop of this.#stop.splice(0)) stop();
  }

  move(ply, id) { return this.#fire.set(this.#ref(`moves/${plyKey(ply)}`), { id, at: this.#fire.serverTimestamp() }); }
  say(text) { return this.#fire.set(this.#ref(`say/${this.you}`), { text, at: this.#fire.serverTimestamp() }); }
  offerDraw(by, ply) { return this.#fire.set(this.#ref('draw'), { by, ply }); }
  end(ending) { return this.#fire.set(this.#ref('ending'), ending); }

  // Een nieuwe partij met omgekeerde kleuren. Waren jullie tegelijk, dan geldt de eerste.
  async rematch(settings, you, name) {
    const room = await createRoom(settings, you === 'w' ? 'b' : 'w', name);
    try {
      await this.#fire.set(this.#ref('rematch'), room.code);
      return room;
    } catch {
      const other = await this.#fire.get(this.#ref('rematch'));
      return joinRoom(other.val(), name);
    }
  }
}

export async function createRoom({ fen, variant, minutes, increment }, you, name) {
  const fire = await connect();
  const code = newCode();
  await fire.set(fire.ref(fire.db, `rooms/${code}`), {
    created: fire.serverTimestamp(), fen, variant, minutes, increment, [you]: fire.uid, names: { [you]: name },
  });
  return new Room(fire, code, you);
}

// Doet mee, of gaat verder als je al meedeed. Geeft null als de partij vol is of niet bestaat.
export async function joinRoom(code, name) {
  const fire = await connect();
  const path = `rooms/${code}`;
  const load = async () => (await fire.get(fire.ref(fire.db, path))).val();
  const data = await load();
  if (!data) return null;
  let { you } = readRoom(data, fire.uid);
  if (!you) {
    if (data.w && data.b) return null;
    you = data.w ? 'b' : 'w';
    try {
      await fire.set(fire.ref(fire.db, `${path}/${you}`), fire.uid);
    } catch {
      return null; // iemand anders was net eerder
    }
    await fire.set(fire.ref(fire.db, `${path}/names/${you}`), name);
  }
  return new Room(fire, code, you);
}

// Meekijken met een partij van iemand anders.
export async function watchRoom(code) {
  const fire = await connect();
  return (await fire.get(fire.ref(fire.db, `rooms/${code}/created`))).exists() ? new Room(fire, code, null) : null;
}

const POOL_LIFE = 3 * 60_000; // wie langer niets liet horen, wacht niet meer

// Zoekt iemand die op dezelfde speeltijd wacht. Is er niemand, dan wacht jij.
// Geeft { room, stop }; stop is er alleen als je wacht.
export async function findRival(settings, name) {
  const fire = await connect();
  const { db, ref, get, set, remove, onDisconnect, serverTimestamp, uid } = fire;
  const pool = ref(db, `queue/${settings.minutes}-${settings.increment}`);
  let own = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const waiting = (await get(pool)).val();
    if (waiting && waiting.uid !== uid && Date.now() + fire.offset() - waiting.at < POOL_LIFE) {
      const room = await joinRoom(waiting.code, name);
      if (room) return { room };
    }
    own ??= await createRoom(settings, Math.random() < 0.5 ? 'w' : 'b', name);
    const entry = { code: own.code, uid, at: serverTimestamp() };
    try {
      await onDisconnect(pool).remove();
      await set(pool, entry);
    } catch (error) {
      await onDisconnect(pool).cancel();
      if (attempt === 3) throw error;
      continue; // iemand anders ging net wachten: kijk opnieuw
    }
    const alive = setInterval(() => { set(pool, entry).catch(() => {}); }, POOL_LIFE / 3);
    return {
      room: own,
      stop() {
        clearInterval(alive);
        onDisconnect(pool).cancel().catch(() => {});
        remove(pool).catch(() => {});
      },
    };
  }
  return null;
}

// Vertelt op welke speeltijden nu iemand wacht, als '5-0'.
export async function watchQueue(onChange) {
  const { db, ref, onValue, uid, offset } = await connect();
  return onValue(ref(db, 'queue'), (snapshot) => {
    onChange(Object.entries(snapshot.val() ?? {})
      .filter(([, entry]) => entry.uid !== uid && Date.now() + offset() - entry.at < POOL_LIFE).map(([key]) => key));
  }, () => onChange([]));
}

// Toernooien
export async function createCup({ minutes, increment }, name) {
  const { db, ref, set, uid, serverTimestamp } = await connect();
  const code = newCode();
  await set(ref(db, `cups/${code}`), { created: serverTimestamp(), owner: uid, minutes, increment, players: { [uid]: name } });
  return code;
}

// Volgt een toernooi en de partijen erin. onChange krijgt { cup, uid, rooms }, of null als het niet bestaat.
export async function openCup(code, onChange) {
  const { db, ref, onValue, set, get, remove, uid } = await connect();
  const path = `cups/${code}`;
  const rooms = {};
  const followed = new Map();
  let cup = null;
  const stop = onValue(ref(db, path), (snapshot) => {
    cup = snapshot.val();
    if (!cup) {
      onChange(null);
      return;
    }
    cup.players ??= {};
    for (const [pair, room] of Object.entries(cup.games ?? {})) {
      if (followed.has(pair) || !validCode(room)) continue;
      followed.set(pair, onValue(ref(db, `rooms/${room}`), (game) => {
        rooms[pair] = game.val();
        onChange({ cup, uid, rooms });
      }));
    }
    onChange({ cup, uid, rooms });
  });
  return {
    code,
    uid,
    join: (name) => set(ref(db, `${path}/players/${uid}`), name),
    quit: () => remove(ref(db, `${path}/players/${uid}`)),
    start: () => set(ref(db, `${path}/started`), true),
    // De partij van een paar: bestaat hij nog niet, dan zet je hem klaar.
    async play(pair, settings, name) {
      const at = ref(db, `${path}/games/${pair.key}`);
      const known = (await get(at)).val();
      if (known) return joinRoom(known, name);
      const room = await createRoom(settings, pair.w === uid ? 'w' : 'b', name);
      try {
        await set(at, room.code);
        return room;
      } catch {
        return joinRoom((await get(at)).val(), name); // je tegenstander was net eerder
      }
    },
    leave() {
      stop();
      for (const end of followed.values()) end();
    },
  };
}
