const BASE_URL = "https://notes-api.dicoding.dev/v1";

async function register({ name, email, password }) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await response.json();
  return data;
}

async function login({ email, password }) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  return data;
}

async function getUserLogged(accessToken) {
  const response = await fetch(`${BASE_URL}/users/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function addNote({ title, body, accessToken }) {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ title, body }),
  });
  const data = await response.json();
  return data;
}

async function getActiveNotes(accessToken) {
  const response = await fetch(`${BASE_URL}/notes`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function getArchivedNotes(accessToken) {
  const response = await fetch(`${BASE_URL}/notes/archived`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function getNote(id, accessToken) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function archiveNote(id, accessToken) {
  const response = await fetch(`${BASE_URL}/notes/${id}/archive`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function unarchiveNote(id, accessToken) {
  const response = await fetch(`${BASE_URL}/notes/${id}/unarchive`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

async function deleteNote(id, accessToken) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const data = await response.json();
  return data;
}

export {
  register,
  login,
  getUserLogged,
  addNote,
  getActiveNotes,
  getArchivedNotes,
  getNote,
  archiveNote,
  unarchiveNote,
  deleteNote,
};
