import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Loader } from "../atoms/Loader";

interface AutocompleteProps {
  options: string[];
  label: string;
  error?: FieldError;
  required?: boolean;
  className?: string;
  onSelect?: (value: string) => void;
  onInputChange: (value: string) => void;
  value?: string;
  isLoading?: boolean;
}

export const Autocomplete = ({
  options,
  label,
  error,
  required,
  className,
  onSelect,
  onInputChange,
  value,
  isLoading,
  ...props
}: AutocompleteProps) => {
  const [query, setQuery] = useState(value);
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

  const handleSelect = (option: string) => {
    setQuery(option);
    onSelect?.(option);
    setIsOpen(false);
  };

  const handleOnChange = (value: string) => {
    setQuery(value);
    onInputChange(value);
    setIsOpen(true);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="floating-label text-md font-medium relative">
        <span>{label}</span>

        <input
          ref={inputRef}
          {...props}
          type="text"
          value={query}
          placeholder={label}
          required={required}
          onChange={(e) => {
            handleOnChange(e.target.value);
          }}
          className={clsx(
            "input input-md w-full outline-0 border bg-gray-800 pr-10",
            error
              ? "border-red-500 focus:border-red-600"
              : "focus:border-turquoise-500 focus:border-2",
            className
          )}
        />

        {/* Dropdown */}
        {isOpen && options.length > 0 && (
          <div
            ref={dropdownRef}
            className="relative top-full mt-1 w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg z-50 max-h-30 overflow-auto"
          >
            {isLoading ? (
              <Loader className="p-4" variant="button" />
            ) : (
              options.map((option, idx) => (
                <div
                  key={idx}
                  onClick={() => handleSelect(option)}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-700"
                >
                  {option}
                </div>
              ))
            )}
          </div>
        )}
      </label>

      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
};
