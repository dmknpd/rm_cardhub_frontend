import { type ChangeEvent } from "react";
import { Input } from "../atoms/Input";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface SearchInputProps {
  search: string;
  setSearch: (value: string) => void;
}

export const SearchInput = ({ search, setSearch }: SearchInputProps) => {
  const handleClear = () => {
    setSearch("");
  };

  return (
    <div className="w-full relative">
      <Input
        placeholder="Search"
        value={search}
        className="pr-10"
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
      />

      <div className="absolute top-2 right-2 z-50">
        {search ? (
          <button onClick={handleClear}>
            <XMarkIcon className="w-6 h-6 hover:text-accent cursor-pointer" />
          </button>
        ) : (
          <MagnifyingGlassIcon className="w-6 h-6" />
        )}
      </div>
    </div>
  );
};
