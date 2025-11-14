import clsx from "clsx";
import type { FieldError } from "react-hook-form";

export interface SelectProps {
  options: string[];
  label?: string;
  error?: FieldError;
  required?: boolean;
  className?: string;
}

export const Select = ({
  options,
  label,
  error,
  required,
  className,
  ...props
}: SelectProps) => {
  return (
    <select
      {...props}
      required={required}
      className={clsx(
        "select w-full outline-0 border bg-gray-800 cursor-pointer",
        error
          ? "border-red-500 focus:border-red-600"
          : " focus:border-turquoise-500 focus:border-2",
        className
      )}
    >
      <option disabled>Select {label}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};
