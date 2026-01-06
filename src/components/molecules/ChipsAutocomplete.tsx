import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Dropdown } from "../atoms/Dropdown";

export interface Chip {
  id: number;
  name: string;
}

interface ChipsAutocompleteFieldProps {
  label: string;
  options: Chip[];
  selectedChips?: Chip[];
  search: string;
  onSearchChange: (value: string) => void;
  onSelect: (value: Chip[]) => void;
  error?: FieldError;
  isLoading?: boolean;
  chipCols?: number;
}

export const ChipsAutocompleteField = ({
  label,
  options,
  selectedChips = [],
  onSearchChange,
  search,
  onSelect,
  error,
  isLoading,
  chipCols = 4,
}: ChipsAutocompleteFieldProps) => {
  const [chips, setChips] = useState<Chip[]>(selectedChips);

  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChips(selectedChips);
  }, [selectedChips]);

  const handleAddChip = (newChip: Chip) => {
    if (!chips.find((chip) => chip.id === newChip.id)) {
      const newChips = [...chips, newChip];
      setChips(newChips);
      onSelect(newChips);
      setIsOpen(false);
      onSearchChange("");
    }
  };

  const handleRemoveChip = (id: number) => {
    const newChips = chips.filter((chip) => chip.id !== id);
    setChips(newChips);
    onSelect(newChips);
  };

  const filteredOptions = options.filter(
    (option) => !chips.find((chip) => chip.id === option.id)
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="floating-label text-md font-medium relative">
        <span className="light:bg-neutral-100">{label}</span>
        <div
          className={clsx(
            "flex flex-col gap-2 p-3 border rounded-md bg-gray-800 light:bg-neutral-100 light:border-neutral-400",
            error
              ? "border-red-500 focus-within:border-red-600"
              : "border-gray-700 focus-within:border-turquoise-500"
          )}
        >
          <div className={`grid grid-cols-${chipCols} gap-2 w-fit`}>
            {chips.map((chip) => (
              <div
                key={chip.id}
                className="badge badge-accent gap-1 py-2 px-3 flex items-center text-white"
              >
                {chip.name}
                <div
                  className="ml-1 cursor-pointer hover:opacity-80"
                  onClick={() => handleRemoveChip(chip.id)}
                >
                  ✕
                </div>
              </div>
            ))}
          </div>

          <input
            ref={inputRef}
            name="chip"
            type="text"
            value={search}
            placeholder={`Enter ${label.toLowerCase()}`}
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 light:text-black"
            onChange={(e) => onSearchChange(e.target.value)}
            onClick={() => setIsOpen(true)}
          />
        </div>
      </label>

      {/* Dropdown */}
      {isOpen && search.length > 2 && (
        <Dropdown
          options={filteredOptions}
          onSelect={handleAddChip}
          isLoading={isLoading}
          optionName="name"
        />
      )}

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
