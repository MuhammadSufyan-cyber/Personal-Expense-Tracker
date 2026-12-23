const LINKS = [
  { href: '#overview', label: 'Overview', icon: '◧' },
  { href: '#insights', label: 'Insights', icon: '◔' },
  { href: '#transactions', label: 'Transactions', icon: '≡' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="logo" aria-hidden="true">₨</span>
        <strong>Expense Tracker</strong>
      </div>
      <nav>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            <span aria-hidden="true">{link.icon}</span> {link.label}
          </a>
        ))}
      </nav>
      <p>Personal finance, one clear page.</p>
    </aside>
  );
}
