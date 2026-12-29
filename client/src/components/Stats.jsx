export default function Stats({ stats }) {
  if (!stats) return null;
  const items = [['Total', stats.total], ['In progress', stats.inProgress], ['Completed', stats.done], ['Overdue', stats.overdue]];

  return (
    <section className="panel summary">
      <div className="ring" style={{ '--value': `${stats.progress}%` }}>
        <span>{stats.progress}%</span>
      </div>
      <div className="stats">
        {items.map(([label, value]) => (
          <div key={label} className={label === 'Overdue' && value ? 'error' : ''}>
            <strong>{value}</strong>
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}