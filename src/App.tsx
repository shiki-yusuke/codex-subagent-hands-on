import { TaskFilter } from './components/TaskFilter';
import { TaskList } from './components/TaskList';
import { TaskStats } from './components/TaskStats';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const { tasks, filteredTasks, query, setQuery, statusFilter, setStatusFilter } = useTasks();

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Codex Hands-on Sample</p>
          <h1>Task Board</h1>
        </div>
        <p className="lead">
          既存の小さなフロントエンドに対して、Codexのサブエージェントで調査・実装・レビューを分業する教材です。
        </p>
      </header>

      <TaskStats totalCount={tasks.length} displayedCount={filteredTasks.length} />
      <TaskFilter
        query={query}
        onQueryChange={setQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <TaskList tasks={filteredTasks} />
    </main>
  );
}
