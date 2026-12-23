const express = require('express');
const supabase = require('../config/supabase');

const router = express.Router();

const TABLE = 'expenses';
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
function validate(body, partial = false) {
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

router.param('id', (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return res.status(400).json({ message: 'Invalid expense ID' });
  }
  next();
});

const notFound = (res) => res.status(404).json({ message: 'Expense not found' });

const serverError = (res, error) => {
  console.error(error);
  return res.status(500).json({ message: 'Internal server error' });
};

router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

router.post('/', async (req, res) => {
  try {
    const { data: record, message } = validate(req.body);
    if (message) return res.status(400).json({ message });

    const { data, error } = await supabase.from(TABLE).insert(record).select().single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    serverError(res, error);
  }
});

const update = (partial) => async (req, res) => {
  try {
    const { data: changes, message } = validate(req.body, partial);
    if (message) return res.status(400).json({ message });

    const { data, error } = await supabase
      .from(TABLE)
      .update(changes)
      .eq('id', req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json(data);
  } catch (error) {
    serverError(res, error);
  }
};

router.put('/:id', update(false));
router.patch('/:id', update(true));

router.delete('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from(TABLE)
      .delete()
      .eq('id', req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return notFound(res);
    res.status(200).json({ message: 'Expense deleted' });
  } catch (error) {
    serverError(res, error);
  }
});

module.exports = router;
