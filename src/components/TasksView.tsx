import { useFetchTasks } from '../hooks/useFetchTasks';
import { ErrorMessage } from './ErrorMessage';
import { TaskForm } from './TaskForm';
import { TaskListItem } from './TaskListItem';

export function TasksView() {
  const { tasks, isLoading, error } = useFetchTasks();

  if (isLoading) {
    return <div className="tasks-loading">Loading tasks...</div>;
  }

  return (
    <section className="tasks-view" aria-label="Task list">
      <header className="tasks-header">
        <p className="tasks-kicker">Personal organization</p>
        <h1>Task Tracker</h1>
        <p className="tasks-subtitle">
          Capture what matters quickly and keep a clean view of what is pending.
        </p>
      </header>

      {error && <ErrorMessage message={error} />}

      <TaskForm />

      {tasks.length === 0 ? (
        <p className="tasks-empty">You do not have any tasks yet. Add your first one to start.</p>
      ) : (
        <ul className="tasks-list">
          {tasks.map((task) => (
            <TaskListItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}
