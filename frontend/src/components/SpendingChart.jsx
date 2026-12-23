import { formatMoney } from '../utils/format';
import { spendingBars } from '../utils/stats';

export default function SpendingChart({ records, period }) {
  const bars = spendingBars(records, period);
  const max = Math.max(...bars.map((bar) => bar.value), 0);

  return (
    <section className="panel">
      <h2>Spending pulse</h2>
      <p className="hint">{period === 'all' ? 'Expenses by month' : 'Expenses by week'}</p>
      {max === 0 ? (
        <p className="status">No expenses to chart yet.</p>
      ) : (
        <div className="bars">
          {bars.map((bar) => (
            <div key={bar.label} className="bar" title={`${bar.label}: ${formatMoney(bar.value)}`}>
              <div className="track">
                <span>{bar.value > 0 ? formatMoney(bar.value) : ''}</span>
                <i style={{ height: `${(bar.value / max) * 82}%` }} />
              </div>
              <small>{bar.label}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
