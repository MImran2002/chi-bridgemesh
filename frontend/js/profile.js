export async function loadProfile() {
  const response = await fetch('/api/profile');
  if (!response.ok) throw new Error('Profile request failed.');
  return (await response.json()).profile;
}

export async function saveProfile(profile) {
  const response = await fetch('/api/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Profile save failed.');
  return result.profile;
}
