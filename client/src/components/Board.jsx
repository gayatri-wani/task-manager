const columns = [['todo', 'To do'], ['in-progress', 'In progress'], ['done', 'Done']];

export default function Board({ tasks, renderCard, onMove }) {
  const drop = (event, status) => {
    event.preventDefault();
    const task = tasks.find((t) => t._id === event.dataTransfer.getData('text/plain'));
    if (task && task.status !== status) onMove(task, { status });
  };

  return (
    <section className="board">
      {columns.map(([status, label]) => {
        const items = tasks.filter((t) => t.status === status);
        return (
          <div key={status} className="column" onDragOver={(e) => e.preventDefault()} onDrop={(e) => drop(e, status)}>
            <h2>{label} <span className="muted">{items.length}</span></h2>
            {items.length ? items.map(renderCard) : <p className="muted">Nothing here yet</p>}
          </div>
        );
      })}
    </section>
  );
}