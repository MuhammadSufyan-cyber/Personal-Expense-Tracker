import { monthName } from '../utils/stats';

export default function Header({ months, period, onPeriod, onAdd }) {
  return (
    <header className="header">
      <div>
        <h1>{period === 'all' ? 'Money overview' : `${monthName(period)} overview`}</h1>
        <p>See where your money went and what is left.</p>
      </div>
      <div className="header-actions">
        <select aria-label="Period" value={period} onChange={(event) => onPeriod(event.target.value)}>
          <option value="all">All time</option>
          {months.map((key) => (
            <option key={key} value={key}>
              {monthName(key)}
            </option>
          ))}
        </select>
        <button type="button" onClick={onAdd}>
          + Add transaction
        </button>
      </div>
    </header>
  );
}
