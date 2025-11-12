export interface NotFoundMessageProps {
  entity?: string;
}

export const NotFoundMessage = ({ entity = "Page" }: NotFoundMessageProps) => {
  return (
    <h1 className="text-2xl font-semibold text-center">{entity} not found</h1>
  );
};
