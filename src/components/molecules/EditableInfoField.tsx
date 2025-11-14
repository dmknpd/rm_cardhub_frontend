import { InfoField } from "../atoms/InfoField";

interface EditableInfoFieldProps {
  label: string;
  value: string | number;
  ActionComponent?: React.ReactNode;
}

export const EditableInfoField = ({
  label,
  value,
  ActionComponent,
}: EditableInfoFieldProps) => (
  <InfoField
    label={label}
    value={
      <span className="flex items-center gap-1">
        {ActionComponent}
        <span className="font-medium">{value}</span>
      </span>
    }
  />
);
