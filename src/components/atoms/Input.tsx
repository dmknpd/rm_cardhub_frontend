import clsx from "clsx";
import type React from "react";
import type { FieldError } from "react-hook-form";

export interface InputProps {
  type?: "text" | "password" | "email" | "number" | "date";
  placeholder?: string;
  error?: FieldError;
  required?: boolean;
  className?: string;
  id?: string;
}

export const Input: React.FC<InputProps> = ({
  error,
  type = "text",
  placeholder,
  required,
  className,
  ...props
}) => {
  return (
    <input
      {...props}
      type={type}
      placeholder={placeholder}
      required={required}
      className={clsx(
        "input input-md w-full outline-0 border bg-gray-800",
        error
          ? "border-red-500 focus:border-red-600"
          : " focus:border-turquoise-500 focus:border-2",
        className
      )}
    />
  );
};
