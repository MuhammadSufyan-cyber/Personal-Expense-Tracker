const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];
const TYPES = ['Income', 'Expense'];
const MAX_AMOUNT = 9999999999.99; // limit of NUMERIC(12, 2)

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  if (value.startsWith('0000')) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // Rejects impossible dates such as 2026-02-30
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// Each rule returns { value } when valid, or { message } when invalid.
const rules = {
  title(input) {
    if (typeof input !== 'string' || !input.trim()) {
      return { message: 'Title is required' };
    }
    return { value: input.trim() };
  },
  amount(input) {
    const isNumberLike =
      typeof input === 'number' || (typeof input === 'string' && input.trim() !== '');
    const number = isNumberLike ? Number(input) : NaN;
    if (!Number.isFinite(number) || number < 0.01 || number > MAX_AMOUNT) {
      return { message: 'Amount must be a number greater than 0' };
    }
    return { value: Math.round(number * 100) / 100 };
  },
  category(input) {
    if (!CATEGORIES.includes(input)) {
      return { message: `Category must be one of: ${CATEGORIES.join(', ')}` };
    }
    return { value: input };
  },
  date(input) {
    if (!isValidDate(input)) {
      return { message: 'Date must be a valid date in YYYY-MM-DD format' };
    }
    return { value: input };
  },
  type(input) {
    if (!TYPES.includes(input)) {
      return { message: `Type must be one of: ${TYPES.join(', ')}` };
    }
    return { value: input };
  },
};

// partial = true (PATCH) checks only the fields that were sent.
function validateExpense(body, partial = false) {
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const data = {};

  for (const [field, rule] of Object.entries(rules)) {
    if (partial && input[field] === undefined) continue;
    const { value, message } = rule(input[field]);
    if (message) return { message };
    data[field] = value;
  }

  if (Object.keys(data).length === 0) return { message: 'No valid fields to update' };
  return { data };
}

module.exports = { validateExpense };
