import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Loader } from "../atoms/Loader";

export interface Chip {
  id: number;
  name: string;
}

interface ChipsAutocompleteFieldProps {
  label: string;
  options: Chip[];
  selectedChips: Chip[];
  search: string;
  onSearchChange: (value: string) => void;
  onSelect: (value: Chip[]) => void;
  error?: FieldError;
  isLoading?: boolean;
}

export const ChipsAutocompleteField = ({
  label,
  options,
  selectedChips,
  onSearchChange,
  search,
  onSelect,
  error,
  isLoading,
}: ChipsAutocompleteFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [chips, setChips] = useState<Chip[]>(selectedChips);

  const handleAddChip = (newChip: Chip) => {
    if (!chips.find((chip) => chip.id === newChip.id)) {
      const newChips = [...chips, newChip];
      setChips(newChips);
      onSelect(newChips);
      setIsOpen(false);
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
        <span>{label}</span>
        <div
          className={clsx(
            "flex flex-col gap-2 p-3 border rounded-md bg-gray-800",
            error
              ? "border-red-500 focus-within:border-red-600"
              : "border-gray-700 focus-within:border-turquoise-500"
          )}
        >
          <div className="grid grid-cols-4 gap-2 w-fit">
            {chips.map((chip) => (
              <div
                key={chip.id}
                className="badge badge-accent gap-1 py-2 px-3 flex items-center"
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
            placeholder={chips.length === 0 ? label : "Enter episode"}
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
            onChange={(e) => onSearchChange(e.target.value)}
            onClick={() => setIsOpen(true)}
          />
        </div>
      </label>

      {isOpen && (options.length > 0 || isLoading) && (
        <div
          ref={dropdownRef}
          className="relative top-0 w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg z-50 max-h-60 overflow-auto"
        >
          {isLoading ? (
            <div className="p-4 flex justify-center">
              <Loader variant="button" />
            </div>
          ) : (
            filteredOptions.map((option) => (
              <div
                key={option.id}
                onClick={() => handleAddChip(option)}
                className="px-4 py-2 cursor-pointer hover:bg-gray-700"
              >
                {option.name}
              </div>
            ))
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
