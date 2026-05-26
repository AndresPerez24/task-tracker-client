import { useState, FormEvent } from 'react';
import { useCreateTaskMutation } from '../hooks/useCreateTaskMutation';
import { ErrorMessage } from './ErrorMessage';

export function TaskForm() {
  const [description, setDescription] = useState('');
  const { createTask, isCreating, error } = useCreateTaskMutation();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createTask(description.trim(), {
      onSuccess: () => setDescription(''),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      {error && <ErrorMessage message={error} />}
      <label htmlFor="task-description" className="sr-only">
        Task description
      </label>
      <div className="task-form__row">
        <input
          id="task-description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          disabled={isCreating}
        />
        <button type="submit" disabled={isCreating || !description.trim()}>
          {isCreating ? 'Adding...' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
