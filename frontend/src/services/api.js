const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/expenses${path}`, {
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'Something went wrong. Please try again.');
  return data;
}

export const getExpenses = () => request();

export const createExpense = (expense) =>
  request('', { method: 'POST', body: JSON.stringify(expense) });

export const updateExpense = (id, expense) =>
  request(`/${id}`, { method: 'PUT', body: JSON.stringify(expense) });

export const deleteExpense = (id) => request(`/${id}`, { method: 'DELETE' });
