interface ErrorMessageProps {
  message?: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => (
  <p className="text-red-500 text-sm text-center">{message}</p>
);
