import { getAuthUser } from './authService';

const STORAGE_KEY_PREFIX = 'user_requests_';

function getStorageKey(email) {
  return `${STORAGE_KEY_PREFIX}${email}`;
}

export function getUserRequests() {
  const user = getAuthUser();
  if (!user?.email) return [];

  const stored = localStorage.getItem(getStorageKey(user.email));
  return stored ? JSON.parse(stored) : [];
}

export function saveUserRequests(requests) {
  const user = getAuthUser();
  if (!user?.email) return;

  localStorage.setItem(getStorageKey(user.email), JSON.stringify(requests));
}

export function saveUserRequest(request) {
  const requests = getUserRequests();
  saveUserRequests([request, ...requests]);
}

export function markRequestCompleted(id) {
  const requests = getUserRequests();
  const updated = requests.map((request) =>
    request.id === id
      ? { ...request, status: 'Completed', completedAt: new Date().toISOString(), progress: 100 }
      : request
  );
  saveUserRequests(updated);
  return updated;
}

export function getActiveRequests() {
  return getUserRequests().filter((request) => request.status !== 'Completed');
}

export function getCompletedRequests() {
  return getUserRequests().filter((request) => request.status === 'Completed');
}
