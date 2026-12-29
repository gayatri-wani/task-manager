export default function Filters({ filters, onChange, categories }) {
  const bind = (key) => ({
    value: filters[key],
    'aria-label': key,
    onChange: (e) => onChange({ ...filters, [key]: e.target.value })
  });

  return (
    <div className="filters">
      <input type="search" placeholder="Search tasks" {...bind('search')} />
      <select {...bind('status')}>
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <select {...bind('priority')}>
        <option value="">All priorities</option>
        <option value="3">High</option>
        <option value="2">Medium</option>
        <option value="1">Low</option>
      </select>
      <select {...bind('category')}>
        <option value="">All categories</option>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select {...bind('sort')}>
        <option value="newest">Newest</option>
        <option value="due">Deadline</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
}