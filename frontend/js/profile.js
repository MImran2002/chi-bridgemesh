let databasePromise;

function openDatabase() {
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open('chi-bridgemesh', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('city');
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); databasePromise = undefined; };
        resolve(db);
      };
      request.onerror = () => reject(request.error);
    }).catch(error => {
      databasePromise = undefined;
      throw error;
    });
  }
  return databasePromise;
}

async function readCity(key, legacyKey, fallback) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('city', 'readwrite');
    const store = tx.objectStore('city');
    const request = store.get(key);
    let value = fallback;
    request.onsuccess = () => {
      if (request.result !== undefined) {
        value = request.result;
        return;
      }
      let legacy;
      try {
        legacy = JSON.parse(localStorage.getItem(legacyKey));
      } catch {
        return;
      }
      if (legacy !== null) {
        value = legacy;
        store.put(value, key);
      }
    };
    tx.oncomplete = () => resolve(value);
    tx.onabort = () => reject(tx.error || new Error('City read aborted.'));
  });
}

async function writeCity(key, value) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('city', 'readwrite');
    tx.objectStore('city').put(value, key);
    tx.oncomplete = () => resolve(value);
    tx.onabort = () => reject(tx.error || new Error('City save aborted.'));
  });
}

export async function loadProfile() {
  const saved = await readCity('profile', 'bridgework-city-identity', null);
  return typeof saved?.displayName === 'string' && typeof saved.cityName === 'string'
    ? saved : null;
}

export function saveProfile(profile) {
  return writeCity('profile', profile);
}

export function loadMoments() {
  return readCity('moments', 'bridgework-theme-moments', []);
}

export function saveMoments(moments) {
  return writeCity('moments', moments);
}
