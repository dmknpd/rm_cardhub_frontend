import { Input, type InputProps } from "../atoms/Input";

interface FormFieldProps extends InputProps {
  label: string;
}

export const FormField = ({
  label,
  error,
  type = "text",
  placeholder,
  required = false,
  ...props
}: FormFieldProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="floating-label text-md font-medium">
        <span className="light:bg-neutral-100">{label}</span>

        <Input
          {...props}
          type={type}
          placeholder={placeholder ? placeholder : label}
          required={required}
          error={error}
        />
      </label>
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
