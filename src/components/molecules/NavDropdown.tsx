import { NavItem } from "./NavItem";

interface NavDropdownProps {
  title: string;
  to: string;
  items: { name: string; to: string }[];
}

export const NavDropdown = ({ title, to, items }: NavDropdownProps) => {
  return (
    <div className="relative group h-full flex items-center">
      {/* Главная ссылка категории */}
      <NavItem
        to={to}
        className="group-hover:bg-white/10 flex items-center gap-1"
      >
        {title}
        {/* Маленькая стрелочка вниз для визуализации */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4 opacity-70"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </NavItem>

      {/* Выпадающий список */}
      <div className="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50">
        <div className="bg-gray-800 border border-gray-700 rounded-md shadow-xl overflow-hidden flex flex-col py-1">
          {items.map((subItem) => (
            <NavItem
              key={subItem.to}
              to={subItem.to}
              className="rounded-none hover:bg-gray-700 text-sm px-4 py-2 block text-left text-gray-300 hover:text-white"
            >
              {subItem.name}
            </NavItem>
          ))}
        </div>
      </div>
    </div>
  );
};
