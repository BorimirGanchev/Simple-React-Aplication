const SESSION_KEY = 'course-project-user';

export function storeSession(email) {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      email,
      loggedInAt: new Date().toISOString(),
    })
  );
}

export function getStoredUser() {
  const rawValue = localStorage.getItem(SESSION_KEY);

  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function isAuthenticated() {
  return Boolean(getStoredUser());
}
