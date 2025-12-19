import type { ChangeEvent } from "react";

interface FilterListItemProps {
  option: string;
  isChecked: boolean;
  onCheck: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const FilterListItem = ({
  option,
  isChecked,
  onCheck,
}: FilterListItemProps) => {
  return (
    <label className="flex items-center gap-1.5">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onCheck}
        className="checkbox checkbox-accent checkbox-sm"
      />
      <span className="capitalize">{option}</span>
    </label>
  );
};
