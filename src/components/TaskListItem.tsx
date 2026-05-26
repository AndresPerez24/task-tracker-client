import type { Task } from '../types/task';

interface TaskListItemProps {
  task: Task;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return 'Just created';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function TaskListItem({ task }: TaskListItemProps) {
  return (
    <li className="task-item">
      <p className="task-item__description">{task.description}</p>
      <span className="task-item__date">{formatDate(task.created_at)}</span>
    </li>
  );
}
