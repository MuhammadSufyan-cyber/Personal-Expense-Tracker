import { formatMoney } from '../utils/format';
import { ofType, sum } from '../utils/stats';

const count = (number, word) => `${number} ${word}${number === 1 ? '' : 's'}`;

export default function SummaryCards({ records }) {
  const incomes = ofType(records, 'Income');
  const expenses = ofType(records, 'Expense');
  const income = sum(incomes);
  const expense = sum(expenses);
  const balance = Math.round((income - expense) * 100) / 100;
  const spent = income > 0 ? Math.round((expense / income) * 100) : 0;

  return (
    <section className="summary">
      <div className="card balance">
        <span>Balance</span>
        <strong>{formatMoney(balance)}</strong>
        <div className="meter" aria-hidden="true">
          <i style={{ width: `${Math.min(spent, 100)}%` }} />
        </div>
        <em>{income > 0 ? `${spent}% of income spent` : 'Add income to see how much you spend'}</em>
      </div>
      <div className="card">
        <span>Total Income</span>
        <strong>{formatMoney(income)}</strong>
        <em className="income">↓ {count(incomes.length, 'deposit')}</em>
      </div>
      <div className="card">
        <span>Total Expense</span>
        <strong>{formatMoney(expense)}</strong>
        <em className="expense">↑ {count(expenses.length, 'payment')}</em>
      </div>
    </section>
  );
}
