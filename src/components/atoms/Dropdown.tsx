import { useI18n } from "../../hooks/i18n/useI18n";
import { Loader } from "./Loader";

interface DropdownProps<T> {
  options: T[];
  optionName: keyof T;
  onSelect: (option: T) => void;
  isLoading?: boolean;
}

export const Dropdown = <T,>({
  options,
  optionName,
  onSelect,
  isLoading,
}: DropdownProps<T>) => {
  const { t } = useI18n();

  return (
    <div className="relative top-full w-full bg-gray-800 border border-gray-700 light:bg-neutral-100 light:border-neutral-400 rounded-md shadow-lg z-50 max-h-30 overflow-auto">
      {isLoading ? (
        <div className="p-4 flex justify-center">
          <Loader variant="button" />
        </div>
      ) : options.length === 0 ? (
        <div className="px-4 py-2 text-gray-400">
          {t("errors.nothingFound")}
        </div>
      ) : (
        options.map((option, idx) => (
          <div
            key={idx}
            onClick={() => onSelect(option)}
            className="px-4 py-2 cursor-pointer hover:bg-gray-700 light:hover:bg-neutral-200"
          >
            {String(option[optionName])}
          </div>
        ))
      )}
    </div>
  );
};
