const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function fetchComponents() {
  const res = await fetch(`${apiBase}/api/components`);
  if (!res.ok) throw new Error('Failed to fetch components');
  return res.json();
}

export async function saveComponents(payload) {
  const res = await fetch(`${apiBase}/api/components`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to save components');
  return res.json();
}
