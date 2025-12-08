export interface NotFoundMessageProps {
  entity?: string;
}

export const NotFoundMessage = ({ entity = "Page" }: NotFoundMessageProps) => {
  return (
    <h2 className="text-xl sm:text-2xl font-semibold text-center">
      {entity} not found
    </h2>
  );
};
