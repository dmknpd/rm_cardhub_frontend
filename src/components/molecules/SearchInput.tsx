import { type ChangeEvent } from "react";
import { Input } from "../atoms/Input";
import { XMarkIcon } from "@heroicons/react/24/outline";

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
      {search && (
        <div className="absolute top-1.5 right-2 z-50 flex gap-2 items-center">
          <button onClick={handleClear}>
            <XMarkIcon className="w-6 h-6 hover:text-accent cursor-pointer" />
          </button>
        </div>
      )}
    </div>
  );
};
