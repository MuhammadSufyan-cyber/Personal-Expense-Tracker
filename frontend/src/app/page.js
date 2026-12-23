'use client';

import { useCallback, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ErrorBanner from '../components/ErrorBanner';
import SummaryCards from '../components/SummaryCards';
import SpendingChart from '../components/SpendingChart';
import CategoryMix from '../components/CategoryMix';
import FilterBar from '../components/FilterBar';
import ExpenseList from '../components/ExpenseList';
import ExpenseForm from '../components/ExpenseForm';
import Modal from '../components/Modal';
import useExpenses from '../hooks/useExpenses';
import useFilters from '../hooks/useFilters';

export default function Home() {
  const { records, loading, error, load, save, remove } = useExpenses();
  const filters = useFilters(records);
  // null = closed, {} = adding, { record } = editing
  const [form, setForm] = useState(null);
  const closeForm = useCallback(() => setForm(null), []);

  const handleSave = async (values) => {
    if (await save(values, form.record?.id)) closeForm();
  };

  const handleDelete = async (record) => {
    if (window.confirm(`Delete "${record.title}"?`)) await remove(record.id);
  };

  const emptyMessage =
    records.length === 0 ? 'No records yet. Add your first one.' : 'No matching records.';

  return (
    <div className="shell">
      <Sidebar />

      <main className="content" id="overview">
        <Header
          months={filters.months}
          period={filters.period}
          onPeriod={filters.setPeriod}
          onAdd={() => setForm({})}
        />
        {!form && <ErrorBanner message={error} onRetry={load} />}
        <SummaryCards records={filters.inPeriod} />

        <div className="charts" id="insights">
          <SpendingChart records={filters.inPeriod} period={filters.period} />
          <CategoryMix records={filters.inPeriod} />
        </div>

        <section className="panel" id="transactions">
          <h2>Transactions</h2>
          <FilterBar
            search={filters.search}
            category={filters.category}
            onSearch={filters.setSearch}
            onCategory={filters.setCategory}
          />
          {loading ? (
            <p className="status">Loading...</p>
          ) : filters.visible.length === 0 ? (
            <p className="status">{emptyMessage}</p>
          ) : (
            <ExpenseList
              records={filters.visible}
              onEdit={(record) => setForm({ record })}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      {form && (
        <Modal onClose={closeForm}>
          <ExpenseForm record={form.record} error={error} onSave={handleSave} onCancel={closeForm} />
        </Modal>
      )}
    </div>
  );
}
