import { Select, type SelectProps } from "../atoms/Select";

interface SelectFieldProps extends SelectProps {
  label: string;
}

export const SelectField = ({
  label,
  options,
  error,
  required,
  ...props
}: SelectFieldProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="floating-label text-md font-medium" htmlFor={label}>
        <span>{label}</span>
        <Select
          {...props}
          options={options}
          label={label}
          required={required}
          error={error}
        />
      </label>
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
