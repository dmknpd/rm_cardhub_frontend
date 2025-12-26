import { useState, useRef, useEffect } from "react";
import { useI18n } from "../../hooks/i18n/useI18n";
import { Button } from "../atoms/Button";
import { GlobeAltIcon } from "@heroicons/react/24/outline";

export function LanguageSwitcher() {
  const { changeLanguage, currentLanguage } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative mx-auto" ref={ref}>
      <Button variant="header" onClick={() => setIsOpen((prev) => !prev)}>
        <div className="size-6 flex items-center justify-center">
          <GlobeAltIcon className="size-4.5" />
        </div>
      </Button>

      {isOpen && (
        <div className="absolute mt-2 w-max md:w-32 -top-32 -left-24 md:top-10 md:left-0 bg-gray-800 border border-gray-700 rounded-md shadow-xl z-10">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              className="w-full"
              variant={currentLanguage === lang.code ? "accent" : "header"}
              onClick={() => {
                changeLanguage(lang.code);
                setIsOpen(false);
              }}
            >
              {lang.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
