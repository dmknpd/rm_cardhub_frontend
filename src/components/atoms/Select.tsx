import clsx from "clsx";
import type { ChangeEventHandler } from "react";
import type { FieldError } from "react-hook-form";

export type SelectOption = {
  label: string;
  value: string;
};

export interface SelectProps {
  options: SelectOption[];
  label?: string;
  error?: FieldError;
  required?: boolean;
  className?: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLSelectElement>;
}

export const Select = ({
  options,
  label,
  error,
  required,
  className,
  value,
  onChange,
  ...props
}: SelectProps) => {
  const normalizedOptions = options.map((option) =>
    typeof option === "string" ? { label: option, value: option } : option
  );

  return (
    <select
      {...props}
      required={required}
      value={value}
      onChange={onChange}
      className={clsx(
        "select w-full outline-0 border bg-gray-800 cursor-pointer light:bg-neutral-100 light:border-neutral-400",
        error
          ? "border-red-500 focus:border-red-600"
          : " focus:border-turquoise-500 focus:border-2",
        className
      )}
    >
      <option disabled>Select {label}</option>
      {normalizedOptions.map(({ label, value }) => (
        <option key={value} value={value} className="hover:bg-neutral-200">
          {label}
        </option>
      ))}
    </select>
  );
};
