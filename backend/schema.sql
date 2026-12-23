create table public.expenses (
  id         bigint generated always as identity primary key,
  title      text not null check (length(trim(title)) > 0),
  amount     numeric(12, 2) not null check (amount > 0),
  category   text not null check (category in ('Food', 'Travel', 'Bills', 'Other')),
  date       date not null,
  type       text not null check (type in ('Income', 'Expense')),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: public keys get no access.
-- The backend uses the service role key, which bypasses RLS.
alter table public.expenses enable row level security;
