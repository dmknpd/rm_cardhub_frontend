import type React from "react";
import { Input, type InputProps } from "../atoms/Input";

interface FormFieldProps extends InputProps {
  label: string;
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
      <Input
        {...props}
        type={type}
        placeholder={placeholder}
        required={required}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
