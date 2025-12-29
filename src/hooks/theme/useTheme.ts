import { useState, useEffect } from "react";
import Cookies from "js-cookie";

export function useTheme() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const savedTheme = Cookies.get("theme");
    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    } else {
      document.documentElement.classList.remove("light");
      setIsLight(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.documentElement.classList.remove("light");
      Cookies.set("theme", "dark", { expires: 365 });
      setIsLight(false);
    } else {
      document.documentElement.classList.add("light");
      Cookies.set("theme", "light", { expires: 365 });
      setIsLight(true);
    }
  };

  return { isLight, toggleTheme };
}
