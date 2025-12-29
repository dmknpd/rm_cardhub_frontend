import { MoonIcon } from "@heroicons/react/24/solid";
import { SunIcon } from "@heroicons/react/24/outline";

import { useTheme } from "../../hooks/theme/useTheme";

export function ThemeSwitcher() {
  const { isLight, toggleTheme } = useTheme();

  return (
    <label className="toggle text-base-content toggle-lg rounded-4xl light:bg-neutral-300">
      <input type="checkbox" checked={isLight} onChange={toggleTheme} />
      <MoonIcon className="size-5" />
      <SunIcon className="size-5" />
    </label>
  );
}
