// Online spelen via Firebase Realtime Database. Wordt pas geladen als je online gaat.
import { getFire } from './firebase.js';
import { newCode, plyKey, readRoom } from './room.js';

let connection = null;

// Wie niet is ingelogd, speelt anoniem; je vrienden hebben dus geen account nodig.
function connect() {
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
