import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface FormContainer extends ChildrenProps {
  title: string;
}

export const FormContainer = ({ title, children }: FormContainer) => {
  return (
    <div className="flex flex-col flex-1 justify-center">
      <div className="sm:mx-auto sm:w-full sm:max-w-md border border-gray-700 rounded-xl p-6 bg-gray-800/40 shadow-md">
        <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">
          {title}
        </h2>

        <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">{children}</div>
      </div>
    </div>
  );
};
