import { CATEGORIES, CATEGORY_ICONS } from '../utils/format';

export default function FilterBar({ search, category, onSearch, onCategory }) {
  return (
    <section className="filters">
      <input
        type="search"
        placeholder="Search by title..."
        aria-label="Search by title"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <div className="chips" role="group" aria-label="Filter by category">
        {['All', ...CATEGORIES].map((option) => (
          <button
            key={option}
            type="button"
            className={option === category ? 'chip active' : 'chip'}
            aria-pressed={option === category}
            onClick={() => onCategory(option)}
          >
            {CATEGORY_ICONS[option]} {option}
          </button>
        ))}
      </div>
    </section>
  );
}
