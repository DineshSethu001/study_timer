export default function TaskQueue({ tasks, selected, onPick }) {
  return (
    <div>
      <h2 className="section-title">Today's queue</h2>
      <div className="task-list">
        {tasks.map((task, i) => (
          <button
            key={task.title}
            type="button"
            className={`task-card${i === selected ? ' selected' : ''}`}
            onClick={() => onPick(i)}
          >
            <span className="task-top">
              <span className="task-title">{task.title}</span>
              <span className={`task-kind ${task.kind === 'Task' ? 'kind-task' : 'kind-study'}`}>
                {task.kind}
              </span>
            </span>
            <span className="dots">
              {Array.from({ length: task.need }, (_, k) => (
                <span key={k} className={`dot${k < task.done ? ' done' : ''}`} />
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
