import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Dropdown } from "../atoms/Dropdown";

interface AutocompleteProps<T> {
  options: T[];
  label: string;
  error?: FieldError;
  search: string;
  onChange: (value: string) => void;
  onSelect: (value: T) => void;
  isLoading?: boolean;

  optionKey: keyof T;
}

export const Autocomplete = <T,>({
  options,
  label,
  error,
  search,
  onChange,
  onSelect,
  isLoading,
  optionKey,
}: AutocompleteProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  const handleInputChange = (val: string) => {
    onChange(val);
    setIsOpen(true);
  };

  const handleSelect = (option: T) => {
    onSelect(option);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="floating-label text-md font-medium relative">
        <span className="light:bg-neutral-100">{label}</span>

        <input
          ref={inputRef}
          type="text"
          value={search}
          placeholder={label}
          onChange={(e) => handleInputChange(e.target.value)}
          onClick={() => options.length > 0 && setIsOpen(true)}
          className={clsx(
            "input input-md w-full outline-0 border bg-gray-800 light:bg-neutral-100 light:border-neutral-400",
            error
              ? "border-red-500 focus:border-red-600"
              : " focus:border-turquoise-500 focus:border-2"
          )}
        />
      </label>

      {/* Dropdown */}
      {isOpen && search.length > 2 && (
        <Dropdown
          options={options}
          onSelect={handleSelect}
          isLoading={isLoading}
          optionName={optionKey}
        />
      )}

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
