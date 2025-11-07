import type { FieldError } from "react-hook-form";
import clsx from "clsx";
import type React from "react";

interface FormFieldProps {
  label: string;
  type: "text" | "password" | "email";
  placeholder?: string;
  error?: FieldError;
  required?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  type = "text",
  placeholder,
  required = false,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium">{label}</label>
      <input
        {...props}
        type={type}
        placeholder={placeholder}
        required={required}
        className={clsx(
          "input w-full outline-0 border bg-gray-800",
          error
            ? "border-red-500 focus:border-red-600"
            : " focus:border-turquoise-500 focus:border-2"
        )}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
