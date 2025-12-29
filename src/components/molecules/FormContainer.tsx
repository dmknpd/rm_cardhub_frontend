import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface FormContainer extends ChildrenProps {
  title: string;
  isLoading?: boolean;
}

export const FormContainer = ({
  title,
  isLoading,
  children,
}: FormContainer) => {
  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white light:text-black mb-6">
        {title}
      </h2>
      {children}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center rounded-md">
          <div className="app_loader"></div>
        </div>
      )}
    </div>
  );
};
