// Je eigen opslag bij je Claude-account, alleen op claude.ai. Lokaal is er geen account.
let account = null;

async function connect() {
  try {
    if (!window.claude?.use) return null;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const id = await user?.id();
    return db && id ? { db, root: `data/users/${id}` } : null;
  } catch {
    return null;
  }
}

// Geeft null als er geen account is.
export function getAccount() {
  account ??= connect();
  return account;
}

export function loadLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* opslag geblokkeerd: spelen kan gewoon door */ }
}
