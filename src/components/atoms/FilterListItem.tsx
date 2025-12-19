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
    <label className="flex items-center space-x-1">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onCheck}
        className="checkbox checkbox-accent"
      />
      <span>{option}</span>
    </label>
  );
};
