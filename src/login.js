// Inloggen op de eigen website, met Google of met een gebruikersnaam of e-mailadres en wachtwoord.
import { clearProgress, setOwner } from './account.js';
import { getFire } from './firebase.js';

// Firebase kent alleen e-mailadressen. Een gebruikersnaam wordt daarom een adres op ons eigen
// domein dat geen post ontvangt. Zo is elke naam ook vanzelf maar één keer te kiezen.
const NAME_DOMAIN = '@speler.schaakspel.firebaseapp.com';
const USERNAME = /^[a-z0-9_-]{3,20}$/i;

// Geeft null als het geen geldige gebruikersnaam is. Hoofdletters maken geen verschil.
export function toEmail(text) {
  if (text.includes('@')) return text;
  return USERNAME.test(text) ? text.toLowerCase() + NAME_DOMAIN : null;
}
const isUsername = (email) => Boolean(email?.endsWith(NAME_DOMAIN));

function emailFor(text) {
  const email = toEmail(text);
  if (!email) throw Object.assign(new Error('gebruikersnaam'), { code: 'auth/username' });
  return email;
}

// Een naam bij een account met e-mail of Google is een tweede, leeg account met hetzelfde wachtwoord.
// Alleen wie dat wachtwoord kent, komt zo bij het e-mailadres dat erachter zit:
//   names/<naam>     { owner, key }   van wie de naam is; key staat er na een nieuw wachtwoord
//   aliases/<id>     { owner, email } alleen te lezen door dat tweede account zelf
//   users/<id>/login { name, alias }  welke naam jij hebt, om hem later te kunnen loslaten
const nameAddress = (name, key) => name.toLowerCase() + (key ? `.${key}` : '') + NAME_DOMAIN;
export const fail = (code) => Object.assign(new Error(code), { code });
const mismatch = (error) => /invalid-credential|wrong-password|user-not-found/.test(error?.code);
const denied = (error) => /permission.denied/i.test(`${error?.code} ${error?.message}`);

// Je gebruikersnaam in kleine letters, of null als je er nog geen hebt.
export async function usernameOf(fire) {
  const user = fire.login.currentUser;
  if (!user) return null;
  if (isUsername(user.email)) return user.email.replace(NAME_DOMAIN, '').toLowerCase();
  return JSON.parse(await readValue(fire, fire.db, `users/${user.uid}/login`) ?? 'null')?.name ?? null;
}

async function readValue({ get, ref }, db, path) {
  try {
    return (await get(ref(db, path))).val();
  } catch (error) {
    if (denied(error)) return null; // de regels voor namen staan nog niet in Firebase
    throw error;
  }
}

const RECENT = 4 * 60_000; // Firebase laat een account alleen verwijderen als je net bent ingelogd

const MESSAGES = {
  username: 'Een gebruikersnaam heeft 3 tot 20 tekens: letters, cijfers, - en _.',
  'no-player': 'Deze speler is niet gevonden. Je vriend moet een gebruikersnaam hebben en het spel daarna een keer geopend hebben.',
  'own-name': 'Dat ben je zelf.',
  'already-friends': 'Jullie zijn al vrienden.',
  'name-taken': 'Deze gebruikersnaam is al bezet. Kies een andere.',
  'wrong-name': 'Deze naam of dit wachtwoord klopt niet. Heeft je account een e-mailadres, probeer het dan daarmee.',
  'old-password': 'Je wachtwoord is veranderd. Log in met je e-mailadres en bewaar daarna je gebruikersnaam opnieuw.',
  'requires-recent-login': 'Log voor de zekerheid eerst uit en weer in, en probeer het dan opnieuw.',
  PERMISSION_DENIED: 'De database laat dit nog niet toe. De eigenaar van deze website moet de nieuwste regels in Firebase zetten.',
  'invalid-credential': 'Deze naam of dit wachtwoord klopt niet.',
  'wrong-password': 'Deze naam of dit wachtwoord klopt niet.',
  'user-not-found': 'Deze naam of dit wachtwoord klopt niet.',
  'user-disabled': 'Dit account is geblokkeerd.',
  'email-already-in-use': 'Deze naam is al bezet. Is het jouw account, kies dan Inloggen.',
  'invalid-email': 'Dit is geen geldig e-mailadres.',
  'missing-password': 'Vul ook een wachtwoord in.',
  'weak-password': 'Kies een langer wachtwoord, van minstens 6 tekens.',
  'password-does-not-meet-requirements': 'Kies een sterker wachtwoord.',
  'too-many-requests': 'Te vaak geprobeerd. Wacht even en probeer het dan opnieuw.',
  'network-request-failed': 'Geen verbinding met de server. Kijk of je internet hebt. Een adblocker kan dit ook tegenhouden.',
  'popup-blocked': 'Je browser hield het venster van Google tegen. Sta pop-ups toe en probeer het opnieuw.',
  'popup-closed-by-user': '',
  'cancelled-popup-request': '',
  'operation-not-allowed': 'Deze manier van inloggen staat nog niet aan.',
  'unauthorized-domain': 'Inloggen met Google is voor deze website nog niet aangezet.',
};
export function loginMessage(error) {
  const code = error?.code?.replace('auth/', '');
  // Een onbekende fout noemen we bij naam, zodat hij te vinden is.
  return MESSAGES[code] ?? `Dat lukte niet. Herlaad de pagina en probeer het opnieuw. (${code ?? error?.name ?? 'onbekend'})`;
}

// fixed: een gebruikersnaam waarmee je inlogt, kun je niet veranderen.
function welcome({ user }) {
  const fixed = isUsername(user.email);
  const name = user.displayName || (fixed ? user.email.replace(NAME_DOMAIN, '') : user.email);
  setOwner({ id: user.uid, name: name || 'Speler', fixed });
}

export async function loginWithGoogle() {
  const { auth, login } = await getFire();
  const provider = new auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  welcome(await auth.signInWithPopup(login, provider));
}

export async function logInWith(name, password) {
  let email = emailFor(name);
  const fire = await getFire();
  const { auth, login, db, aside } = fire;
  if (isUsername(email)) {
    const entry = await readValue(fire, db, `names/${name.toLowerCase()}`);
    const address = nameAddress(name, entry?.key);
    const linked = await aside(async (other, otherDb) => {
      const { user } = await auth.signInWithEmailAndPassword(other, address, password);
      return readValue(fire, otherDb, `aliases/${user.uid}`);
    }).catch((error) => { throw mismatch(error) ? fail('wrong-name') : error; });
    if (entry && !linked) throw fail('wrong-name');
    email = linked?.email ?? address;
    try {
      welcome(await auth.signInWithEmailAndPassword(login, email, password));
    } catch (error) {
      throw linked && mismatch(error) ? fail('old-password') : error;
    }
    return;
  }
  welcome(await auth.signInWithEmailAndPassword(login, email, password));
}

export async function createAccount(name, password) {
  const email = emailFor(name);
  const { auth, login } = await getFire();
  const made = await auth.createUserWithEmailAndPassword(login, email, password);
  // Lukt dit niet, dan staat de naam in kleine letters; inloggen werkt gewoon.
  if (isUsername(email)) await auth.updateProfile(made.user, { displayName: name }).catch(() => {});
  welcome(made);
}

// Geeft je account een gebruikersnaam waarmee je ook kunt inloggen.
export async function chooseName(name, password) {
  emailFor(name.replace('@', ' ')); // een e-mailadres is hier geen geldige naam
  const fire = await getFire();
  const { auth, login, db, ref, set, aside } = fire;
  const user = login.currentUser;
  const key = name.toLowerCase();

  // Het wachtwoord moet dat van je account zijn. Met alleen Google heb je er nog geen; dan wordt dit het.
  const credential = auth.EmailAuthProvider.credential(user.email, password);
  if (user.providerData.some(({ providerId }) => providerId === 'password')) await auth.reauthenticateWithCredential(user, credential);
  else await auth.linkWithCredential(user, credential);

  const entry = await readValue(fire, db, `names/${key}`);
  if (entry && entry.owner !== user.uid) throw fail('name-taken');
  const before = JSON.parse(await readValue(fire, db, `users/${user.uid}/login`) ?? 'null');
  const works = entry && await aside((other) => auth.signInWithEmailAndPassword(other, nameAddress(key, entry.key), password)).then(() => true, (error) => {
    if (mismatch(error)) return false;
    throw error;
  });
  if (!works) {
    const alias = await aside(async (other, otherDb) => {
      // Na een nieuw wachtwoord is het oude tweede account onbereikbaar; dan komt er een nieuw.
      const code = entry ? Math.random().toString(36).slice(2, 10).padEnd(8, '0') : null;
      const made = await auth.createUserWithEmailAndPassword(other, nameAddress(key, code), password)
        .catch((error) => { throw error.code === 'auth/email-already-in-use' ? fail('name-taken') : error; });
      try {
        await set(ref(otherDb, `aliases/${made.user.uid}`), { owner: user.uid, email: user.email });
        if (code) await set(ref(db, `names/${key}/key`), code);
        else await set(ref(otherDb, `names/${key}`), { owner: user.uid });
      } catch (error) {
        await auth.deleteUser(made.user).catch(() => {});
        throw error;
      }
      return made.user.uid;
    });
    if (before) await releaseName(fire, before, before.name === key ? null : password);
    await set(ref(db, `users/${user.uid}/login`), JSON.stringify({ name: key, alias }));
  }
  await auth.updateProfile(user, { displayName: name });
  welcome({ user });
}

// Laat een naam los. Met het wachtwoord erbij kan daarna iemand anders hem kiezen.
async function releaseName(fire, { name, alias }, password) {
  const { auth, db, ref, remove, aside } = fire;
  const entry = await readValue(fire, db, `names/${name}`);
  await remove(ref(db, `aliases/${alias}`)).catch(() => {});
  if (password === null) return; // zelfde naam, alleen een nieuw wachtwoord
  await remove(ref(db, `handles/${name}`)).catch(() => {});
  await remove(ref(db, `names/${name}`)).catch(() => {});
  if (password) {
    await aside(async (other) => {
      const { user } = await auth.signInWithEmailAndPassword(other, nameAddress(name, entry?.key), password);
      await auth.deleteUser(user);
    }).catch(() => {});
  }
}

export async function resetPassword(email) {
  const { auth, login } = await getFire();
  await auth.sendPasswordResetEmail(login, email);
}

// De voortgang staat dan bij het account en gaat weg uit deze browser.
export async function logOut() {
  const { auth, login } = await getFire();
  await auth.signOut(login);
  clearProgress();
}

// Ruimt op wat anderen van je zien, voor je account verdwijnt.
async function forgetPlayer({ db, ref, get, remove }, uid) {
  const friends = (await get(ref(db, `friends/${uid}`))).val() ?? {};
  await Promise.all(Object.keys(friends).flatMap((id) => [remove(ref(db, `friends/${id}/${uid}`)), remove(ref(db, `asks/${id}/${uid}`)), remove(ref(db, `friends/${uid}/${id}`))]));
  await remove(ref(db, `players/${uid}`));
  const groups = (await get(ref(db, `groupsOf/${uid}`))).val() ?? {};
  await Promise.all(Object.keys(groups).map((code) => remove(ref(db, `groups/${code}/members/${uid}`))));
  await remove(ref(db, `groupsOf/${uid}`));
}

// Wist het account en alles wat erbij hoort. Geeft false als je daarvoor eerst opnieuw moet inloggen.
export async function removeAccount() {
  const fire = await getFire();
  const { auth, login, db, ref, remove } = fire;
  const user = login.currentUser;
  if (Date.now() - Date.parse(user.metadata.lastSignInTime) > RECENT) return false;
  const named = JSON.parse(await readValue(fire, db, `users/${user.uid}/login`) ?? 'null');
  await forgetPlayer(fire, user.uid).catch(() => {}); // ook als de regels voor vrienden er nog niet zijn
  if (named) await releaseName(fire, named);
  else if (isUsername(user.email)) await remove(ref(db, `handles/${await usernameOf(fire)}`)).catch(() => {});
  await remove(ref(db, `users/${user.uid}`));
  await auth.deleteUser(user);
  clearProgress();
  return true;
}
