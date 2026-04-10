import type { StatusFilter } from '../types';

type TaskFilterProps = {
  query: string;
  onQueryChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
};

export function TaskFilter({
  query,
  onQueryChange,
  statusFilter,
  onStatusFilterChange,
}: TaskFilterProps) {
  return (
    <section className="panel">
      <div className="filter-row">
        <label className="field">
          <span>検索</span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="タスク名で検索"
          />
        </label>

        <label className="field">
          <span>ステータス</span>
          <select
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value as StatusFilter)}
          >
            <option value="all">すべて</option>
            <option value="todo">未着手</option>
            <option value="doing">進行中</option>
            <option value="done">完了</option>
          </select>
        </label>
      </div>
    </section>
  );
}
