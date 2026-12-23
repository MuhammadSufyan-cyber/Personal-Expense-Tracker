'use client';

import { useCallback, useEffect, useState } from 'react';
import { createExpense, deleteExpense, getExpenses, updateExpense } from '../services/api';

const byNewest = (a, b) =>
  b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at);

// Holds the records and every API action. save and remove return true on success.
export default function useExpenses() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRecords(await getExpenses());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (values, id) => {
    setError('');
    try {
      const saved = id ? await updateExpense(id, values) : await createExpense(values);
      setRecords((current) =>
        [...current.filter((item) => item.id !== saved.id), saved].sort(byNewest)
      );
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const remove = async (id) => {
    setError('');
    try {
      await deleteExpense(id);
      setRecords((current) => current.filter((item) => item.id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  return { records, loading, error, load, save, remove };
}
