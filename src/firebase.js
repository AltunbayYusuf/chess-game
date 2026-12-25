// De verbinding met Firebase, voor inloggen en online spelen. Wordt pas geladen als dat nodig is.
import { firebaseConfig } from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/13.5.1';
let connection = null;

// Op claude.ai kan Firebase niet; daar is er een eigen account.
export const hasServer = Boolean(firebaseConfig) && !globalThis.claude?.use;

export function getFire() {
  connection ??= (async () => {
    const [app, auth, database] = await Promise.all(['app', 'auth', 'database'].map((name) => import(`${SDK}/firebase-${name}.js`)));
    const project = app.initializeApp(firebaseConfig);
    const login = auth.getAuth(project);
    login.languageCode = 'nl'; // voor de mail bij een vergeten wachtwoord
    await login.authStateReady();
    return { ...database, db: database.getDatabase(project), auth, login };
  })();
  connection.catch(() => { connection = null; }); // volgende keer opnieuw proberen
  return connection;
}
