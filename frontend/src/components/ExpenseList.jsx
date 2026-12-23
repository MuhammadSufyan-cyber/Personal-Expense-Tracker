import { CATEGORY_ICONS, formatDate, formatMoney } from '../utils/format';

export default function ExpenseList({ records, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Type</th>
            <th className="right">Amount</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td className="title">
                <span className="badge" aria-hidden="true">
                  {CATEGORY_ICONS[record.category]}
                </span>
                {record.title}
              </td>
              <td data-label="Category">{record.category}</td>
              <td data-label="Date">{formatDate(record.date)}</td>
              <td data-label="Type">
                <span className={`pill ${record.type.toLowerCase()}`}>{record.type}</span>
              </td>
              <td data-label="Amount" className={`right amount ${record.type.toLowerCase()}`}>
                {record.type === 'Income' ? '+' : '−'} {formatMoney(record.amount)}
              </td>
              <td className="right actions">
                <button type="button" className="ghost" onClick={() => onEdit(record)}>
                  Edit
                </button>
                <button type="button" className="ghost danger" onClick={() => onDelete(record)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
