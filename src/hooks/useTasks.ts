import { useMemo, useState } from 'react';
import { initialTasks } from '../mocks/tasks';
import type { StatusFilter, Task } from '../types';

export function useTasks() {
  const [tasks] = useState<Task[]>(initialTasks);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesQuery = task.title.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'all' ? true : task.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter, tasks]);

  return {
    tasks,
    filteredTasks,
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
  };
}
