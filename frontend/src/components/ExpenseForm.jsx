'use client';

import { useState } from 'react';
import { CATEGORIES, TYPES } from '../utils/format';

const today = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const toForm = (record) => ({
  title: record?.title ?? '',
  amount: record ? String(record.amount) : '',
  category: record?.category ?? 'Food',
  date: record?.date ?? today(),
  type: record?.type ?? 'Expense',
});

function validate(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!(Number(form.amount) >= 0.01)) errors.amount = 'Enter an amount greater than 0';
  else if (Number(form.amount) > 9999999999.99) errors.amount = 'Amount is too large';
  if (!form.date) errors.date = 'Choose a valid date';
  return errors;
}

// The parent gives this component a new key when the edited record changes.
export default function ExpenseForm({ record, error, onSave, onCancel }) {
  const [form, setForm] = useState(() => toForm(record));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    await onSave({ ...form, title: form.title.trim(), amount: Number(form.amount) });
    setSaving(false);
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{record ? 'Edit transaction' : 'Add transaction'}</h2>
      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}

      <div className="toggle" role="group" aria-label="Type">
        {TYPES.map((option) => (
          <button
            key={option}
            type="button"
            className={form.type === option ? `active ${option.toLowerCase()}` : ''}
            aria-pressed={form.type === option}
            onClick={() => setForm((current) => ({ ...current, type: option }))}
          >
            {option}
          </button>
        ))}
      </div>

      <label>
        Title
        <input name="title" autoFocus value={form.title} onChange={change} placeholder={form.type === 'Income' ? 'e.g. Salary' : 'e.g. Lunch'} />
        {errors.title && <small>{errors.title}</small>}
      </label>

      <label>
        Amount (Rs)
        <input name="amount" type="number" step="0.01" min="0" placeholder="0" value={form.amount} onChange={change} />
        {errors.amount && <small>{errors.amount}</small>}
      </label>

      <label>
        Category
        <select name="category" value={form.category} onChange={change}>
          {CATEGORIES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      <label>
        Date
        <input name="date" type="date" value={form.date} onChange={change} />
        {errors.date && <small>{errors.date}</small>}
      </label>

      <div className="actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : record ? 'Save changes' : `Add ${form.type.toLowerCase()}`}
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
