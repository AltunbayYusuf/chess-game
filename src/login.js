// Inloggen op de eigen website, met Google of met e-mail en wachtwoord.
import { clearProgress, setOwner } from './account.js';
import { getFire } from './firebase.js';

const RECENT = 4 * 60_000; // Firebase laat een account alleen verwijderen als je net bent ingelogd

const MESSAGES = {
  'invalid-credential': 'Dit e-mailadres of wachtwoord klopt niet.',
  'wrong-password': 'Dit e-mailadres of wachtwoord klopt niet.',
  'user-not-found': 'Dit e-mailadres of wachtwoord klopt niet.',
  'user-disabled': 'Dit account is geblokkeerd.',
  'email-already-in-use': 'Er is al een account met dit e-mailadres. Kies Inloggen.',
  'invalid-email': 'Dit is geen geldig e-mailadres.',
  'missing-email': 'Vul eerst je e-mailadres in.',
  'missing-password': 'Vul ook een wachtwoord in.',
  'weak-password': 'Kies een langer wachtwoord, van minstens 6 tekens.',
  'password-does-not-meet-requirements': 'Kies een sterker wachtwoord.',
  'too-many-requests': 'Te vaak geprobeerd. Wacht even en probeer het dan opnieuw.',
  'popup-blocked': 'Je browser hield het venster van Google tegen. Sta pop-ups toe en probeer het opnieuw.',
  'popup-closed-by-user': '',
  'cancelled-popup-request': '',
  'operation-not-allowed': 'Deze manier van inloggen staat nog niet aan.',
  'unauthorized-domain': 'Inloggen met Google is voor deze website nog niet aangezet.',
};
export const loginMessage = (error) => MESSAGES[error?.code?.replace('auth/', '')] ?? 'Dat lukte niet. Kijk of je internet hebt en probeer het opnieuw.';

function welcome({ user }) {
  setOwner({ id: user.uid, name: user.displayName || user.email || 'Speler' });
}

export async function loginWithGoogle() {
  const { auth, login } = await getFire();
  const provider = new auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  welcome(await auth.signInWithPopup(login, provider));
}

export async function loginWithEmail(email, password) {
  const { auth, login } = await getFire();
  welcome(await auth.signInWithEmailAndPassword(login, email, password));
}

export async function createAccount(email, password) {
  const { auth, login } = await getFire();
  welcome(await auth.createUserWithEmailAndPassword(login, email, password));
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
