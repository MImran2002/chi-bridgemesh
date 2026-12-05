const key = 'bridgework-city-identity';

export function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(key, JSON.stringify(profile));
  return profile;
}
