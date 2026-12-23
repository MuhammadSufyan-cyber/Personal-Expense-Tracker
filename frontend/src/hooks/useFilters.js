'use client';

import { useState } from 'react';
import { monthsIn } from '../utils/stats';

// Month period, plus search by title and filter by category.
export default function useFilters(records) {
  const [period, setPeriod] = useState('all');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const months = monthsIn(records);
  // Falls back to all time if the chosen month has no records left.
  const activePeriod = months.includes(period) ? period : 'all';

  const inPeriod =
    activePeriod === 'all'
      ? records
      : records.filter((record) => record.date.startsWith(activePeriod));

  const visible = inPeriod.filter(
    (record) =>
      record.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (category === 'All' || record.category === category)
  );

  return {
    months,
    period: activePeriod,
    setPeriod,
    inPeriod,
    search,
    setSearch,
    category,
    setCategory,
    visible,
  };
}
