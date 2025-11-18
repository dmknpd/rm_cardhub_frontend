import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Loader } from "../atoms/Loader";

interface AutocompleteProps<T> {
  options: T[];
  label: string;
  error?: FieldError;
  value?: string;
  onChange: (value: string) => void;
  onSelect: (value: T) => void;
  isLoading?: boolean;
}

export const Autocomplete = <T extends { name: string }>({
  options,
  label,
  error,
  value,
  onChange,
  onSelect,
  isLoading,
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
        <span>{label}</span>

        <input
          ref={inputRef}
          type="text"
          value={value}
          placeholder={label}
          onChange={(e) => handleInputChange(e.target.value)}
          onClick={() => options.length > 0 && setIsOpen(true)}
          className={clsx(
            "input input-md w-full outline-0 border bg-gray-800 pr-10",
            error
              ? "border-red-500 focus:border-red-600"
              : "focus:border-turquoise-500 focus:border-2"
          )}
        />
      </label>

      {/* Dropdown */}
      {isOpen && (options.length > 0 || isLoading) && (
        <div
          ref={dropdownRef}
          className="relative top-full w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg z-50 max-h-30 overflow-auto"
        >
          {isLoading ? (
            <div className="p-4 flex justify-center">
              <Loader variant="button" />
            </div>
          ) : (
            options.map((option, idx) => (
              <div
                key={idx}
                onClick={() => handleSelect(option)}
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
