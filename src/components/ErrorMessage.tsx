interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div role="alert" className="error-message">
      <strong>Error:</strong> {message}
    </div>
  );
}
