const priorities = { 1: 'Low', 2: 'Medium', 3: 'High' };

export default function TaskCard({ task, onEdit, onDelete, onUpdate }) {
  const due = task.dueDate?.slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  const open = task.status !== 'done';
  const completed = task.subtasks.filter((s) => s.done).length;

  const toggle = (index) =>
    onUpdate({ subtasks: task.subtasks.map((s, i) => (i === index ? { ...s, done: !s.done } : s)) });

  return (
    <article
      className={`panel card p${task.priority} ${open ? '' : 'finished'}`}
      draggable
      onDragStart={(e) => e.dataTransfer.setData('text/plain', task._id)}
    >
      <div className="tags">
        <span className="tag">{task.category}</span>
        <span className="tag">{priorities[task.priority]}</span>
        {due && open && due <= today && <span className="tag alert">{due < today ? 'Overdue' : 'Due today'}</span>}
      </div>
      <h3>{task.title}</h3>
      {task.description && <p className="muted">{task.description}</p>}
      {due && <small>Deadline: {due}</small>}
      {task.subtasks.length > 0 && (
        <details>
          <summary>{completed} of {task.subtasks.length} steps done</summary>
          {task.subtasks.map((s, i) => (
            <label className="check" key={s._id}>
              <input type="checkbox" checked={s.done} onChange={() => toggle(i)} /> {s.title}
            </label>
          ))}
        </details>
      )}
      {task.subtasks.length > 0 && <progress max={task.subtasks.length} value={completed} />}
      <div className="row">
        <select aria-label="status" value={task.status} onChange={(e) => onUpdate({ status: e.target.value })}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <button className="link" onClick={onEdit}>Edit</button>
        <button className="link" onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}