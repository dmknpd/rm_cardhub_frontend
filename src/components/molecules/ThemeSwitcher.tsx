import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { useTheme } from "../../hooks/theme/useTheme";

export function ThemeSwitcher() {
  const { isLight, toggleTheme } = useTheme();

  return (
    <label className="toggle text-base-content toggle-lg rounded-4xl">
      <input type="checkbox" checked={isLight} onChange={toggleTheme} />
      <MoonIcon className="size-5" />
      <SunIcon className="size-5" />
    </label>
  );
}
