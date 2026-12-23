// Calculations for the cards and charts. Money is added in whole paisa.
import { CATEGORIES } from './format';

export const sum = (records) =>
  records.reduce((total, record) => total + Math.round(Number(record.amount) * 100), 0) / 100;

export const ofType = (records, type) => records.filter((record) => record.type === type);

export const monthName = (key, options = { month: 'long', year: 'numeric' }) =>
  new Date(`${key}-01T00:00:00`).toLocaleDateString('en-GB', options);

export const monthsIn = (records) =>
  [...new Set(records.map((record) => record.date.slice(0, 7)))].sort().reverse();

// One bar per week for a single month, otherwise one per month (last 6 with data).
export function spendingBars(records, period) {
  const expenses = ofType(records, 'Expense');

  if (period === 'all') {
    return monthsIn(expenses)
      .slice(0, 6)
      .reverse()
      .map((key) => ({
        label: monthName(key, { month: 'short', year: '2-digit' }),
        value: sum(expenses.filter((record) => record.date.startsWith(key))),
      }));
  }

  const [year, month] = period.split('-').map(Number);
  const lastDay = new Date(year, month, 0).getDate();
  const shortMonth = monthName(period, { month: 'short' });

  return [1, 8, 15, 22, 29]
    .filter((start) => start <= lastDay)
    .map((start) => {
      const end = Math.min(start + 6, lastDay);
      const inWeek = expenses.filter((record) => {
        const day = Number(record.date.slice(8));
        return day >= start && day <= end;
      });
      return {
        label: start === end ? `${start} ${shortMonth}` : `${start}–${end} ${shortMonth}`,
        value: sum(inWeek),
      };
    });
}

export function categoryTotals(records) {
  const expenses = ofType(records, 'Expense');
  const total = sum(expenses);

  return CATEGORIES.map((name) => {
    const value = sum(expenses.filter((record) => record.category === name));
    return { name, value, share: total > 0 ? Math.round((value / total) * 100) : 0 };
  }).sort((a, b) => b.value - a.value);
}
