import { CATEGORY_ICONS, formatMoney } from '../utils/format';
import { categoryTotals } from '../utils/stats';

export default function CategoryMix({ records }) {
  return (
    <section className="panel">
      <h2>Category mix</h2>
      <p className="hint">Share of your spending</p>
      <ul className="mix">
        {categoryTotals(records).map((item) => (
          <li key={item.name} title={`${item.name}: ${formatMoney(item.value)} (${item.share}%)`}>
            <div>
              <span>
                {CATEGORY_ICONS[item.name]} {item.name}
              </span>
              <span>
                <b>{formatMoney(item.value)}</b> · {item.share}%
              </span>
            </div>
            <div className="meter">
              <i style={{ width: `${item.share}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
