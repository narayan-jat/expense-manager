const API_BASE =
  process.env.REACT_APP_API_URL?.replace(/\/$/, '') || 'http://localhost:3001';

async function parseErrorResponse(res) {
  try {
    const body = await res.json();
    if (body?.error) return body.error;
    if (body?.message) return body.message;
  } catch {
    /* ignore */
  }
  return res.statusText || 'Request failed';
}

/**
 * @param {string} [userId]
 * @param {string} [month] YYYY-MM
 */
export async function fetchExpenses(userId, month) {
  const params = new URLSearchParams();
  if (userId) params.set('userId', userId);
  if (month) params.set('month', month);
  const q = params.toString();
  const url = `${API_BASE}/expenses${q ? `?${q}` : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(await parseErrorResponse(res));
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/expenses/categories`);
  if (!res.ok) throw new Error(await parseErrorResponse(res));
  const data = await res.json();
  return Array.isArray(data.categories) ? data.categories : [];
}

/**
 * @param {{ user_id: string, description: string, amount: number, date: string, categoryName: string }} body
 */
export async function createExpense(body) {
  const res = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await parseErrorResponse(res));
  return res.json();
}

/**
 * @param {string} id
 * @param {{ description: string, amount: number, date: string, categoryName: string }} body
 */
export async function updateExpense(id, body) {
  const res = await fetch(`${API_BASE}/expenses/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await parseErrorResponse(res));
  return res.json();
}

export async function removeExpense(id) {
  const res = await fetch(`${API_BASE}/expenses/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error(await parseErrorResponse(res));
  return res.json();
}
