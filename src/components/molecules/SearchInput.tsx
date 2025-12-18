import { type ChangeEvent } from "react";
import { Input } from "../atoms/Input";

interface SearchInputProps {
  search: string;
  setSearch: (value: string) => void;
}

export const SearchInput = ({ search, setSearch }: SearchInputProps) => {
  return (
    <Input
      placeholder="Search"
      value={search}
      onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
    />
  );
};
