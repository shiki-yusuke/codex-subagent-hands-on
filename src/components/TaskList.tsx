import type { Task } from '../types';

type TaskListProps = {
  tasks: Task[];
};

const statusLabel = {
  todo: '未着手',
  doing: '進行中',
  done: '完了',
} as const;

export function TaskList({ tasks }: TaskListProps) {
  return (
    <section className="panel">
      <div className="list-header">
        <h2>タスク一覧</h2>
        <span>{tasks.length} 件</span>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-card" key={task.id}>
            <div className="task-card-top">
              <strong>{task.title}</strong>
              <span className={`status-badge status-${task.status}`}>{statusLabel[task.status]}</span>
            </div>
            <p>{task.description}</p>
            <div className="meta-row">
              <span>担当: {task.assignee}</span>
              <span>期限: {task.dueDate}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
