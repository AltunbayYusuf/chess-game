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

const RECENT = 4 * 60_000; // Firebase laat een account alleen verwijderen als je net bent ingelogd

const MESSAGES = {
  username: 'Een gebruikersnaam heeft 3 tot 20 tekens: letters, cijfers, - en _.',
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
  const email = emailFor(name);
  const { auth, login } = await getFire();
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

// Hoe je in het spel heet, als je met Google of e-mail inlogt.
export async function rename(name) {
  if (!USERNAME.test(name)) throw Object.assign(new Error('gebruikersnaam'), { code: 'auth/username' });
  const { auth, login } = await getFire();
  await auth.updateProfile(login.currentUser, { displayName: name });
  welcome({ user: login.currentUser });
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

// Wist het account en alles wat erbij hoort. Geeft false als je daarvoor eerst opnieuw moet inloggen.
export async function removeAccount() {
  const { auth, login, db, ref, remove } = await getFire();
  const user = login.currentUser;
  if (Date.now() - Date.parse(user.metadata.lastSignInTime) > RECENT) return false;
  await remove(ref(db, `users/${user.uid}`));
  await auth.deleteUser(user);
  clearProgress();
  return true;
}
