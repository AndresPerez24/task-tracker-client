import { render, screen } from '@testing-library/react';
import { TaskListItem } from '../../components/TaskListItem';
import { createMockTask } from '../utils/testUtils';

describe('TaskListItem', () => {
  it('renders task description', () => {
    const task = createMockTask({ description: 'Buy groceries' });

    render(<TaskListItem task={task} />);

    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  });

  it('renders as a list item', () => {
    const { container } = render(<TaskListItem task={createMockTask()} />);

    expect(container.querySelector('li')).toBeInTheDocument();
  });
});
