export const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];
export const TYPES = ['Income', 'Expense'];
export const CATEGORY_ICONS = { All: '🗂️', Food: '🍔', Travel: '🚗', Bills: '🧾', Other: '📦' };

export const formatMoney = (value) =>
  `Rs ${Number(value).toLocaleString('en-PK', { maximumFractionDigits: 2 })}`;

export const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
