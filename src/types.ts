export type TaskStatus = 'todo' | 'doing' | 'done';

export type Task = {
  id: number;
  title: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
  description: string;
};

export type StatusFilter = 'all' | TaskStatus;
