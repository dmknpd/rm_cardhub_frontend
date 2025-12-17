import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useAuth } from "../../hooks/auth/useAuth";
import { Logo } from "../atoms/Logo";
import { AuthButtons } from "../molecules/auth/AuthButtons";
import { NavItem } from "../molecules/NavItem";
import { useLocation } from "react-router-dom";
import clsx from "clsx";

interface menuItem extends navItem {
  submenu: navItem[];
}

interface navItem {
  name: string;
  to: string;
}

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { login, isAuthLoading, accessToken } = useAuth();
  const location = useLocation();

  const navigation = [
    {
      name: "Cards",
      to: "/locations", // базовый путь для активации
      submenu: [
        { name: "Locations", to: "/locations" },
        { name: "Episodes", to: "/episodes" },
        { name: "Card Sets", to: "/card-sets" },
      ],
    },
    { name: "Auctions", to: "/auctions" },
    { name: "Users", to: "/users" },
    { name: "Chats", to: "/chats" },
    {
      name: login ?? "Профиль",
      to: "/profile",
      submenu: [
        { name: "Profile", to: "/profile" },
        { name: "My Cards", to: "/profile/cards" },
        { name: "My Card Sets", to: "/profile/card-sets" },
      ],
    },
  ];

  const isParentActive = (item: menuItem) => {
    if (!item.submenu) return false;
    return item.submenu.some((sub: navItem) =>
      location.pathname.startsWith(sub.to)
    );
  };

  return (
    <header className="fixed top-0 navbar bg-gray-800 text-gray-200 shadow-md z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-1">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden sm:flex space-x-6 ml-auto items-center">
          {login &&
            navigation.map((item) =>
              item.submenu ? (
                <div key={item.name} className="relative group">
                  <button
                    className={clsx(
                      "px-3 py-2 rounded-md text-md font-medium transition-colors duration-200 flex items-center",
                      isParentActive(item) || location.pathname === item.to
                        ? "bg-gray-950/50 text-white"
                        : "hover:bg-white/10 text-gray-200"
                    )}
                  >
                    {item.name} <span className="ml-1">▼</span>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {item.submenu.map((sub: navItem) => (
                      <NavItem
                        key={sub.name}
                        to={sub.to}
                        className="block px-4 py-2 hover:bg-gray-700 text-left w-full"
                      >
                        {sub.name}
                      </NavItem>
                    ))}
                  </div>
                </div>
              ) : (
                <NavItem key={item.name} to={item.to}>
                  {item.name}
                </NavItem>
              )
            )}
          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <AuthButtons isLoggedIn={!!accessToken} />
          )}
        </nav>

        {/* Mobile menu button */}
        <div className="sm:hidden ml-auto">
          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="btn btn-ghost btn-square text-gray-300 hover:bg-gray-700"
            >
              {menuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-gray-800 border-t border-gray-700 z-10 shadow-lg">
          <ul className="menu menu-sm px-2 py-2 w-full">
            {login &&
              navigation.map((item) =>
                item.submenu ? (
                  <li key={item.name}>
                    <details
                      open={isParentActive(item)}
                      className="w-full text-center"
                    >
                      <summary
                        className={clsx(
                          "py-4 text-lg font-medium",
                          isParentActive(item) && "bg-gray-950/50"
                        )}
                      >
                        {item.name}
                      </summary>
                      <ul className="bg-gray-900 rounded-box">
                        {item.submenu.map((sub: navItem) => (
                          <li key={sub.name}>
                            <NavItem
                              to={sub.to}
                              onClick={() => setMenuOpen(false)}
                              className="py-3 text-center"
                            >
                              {sub.name}
                            </NavItem>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.name}>
                    <NavItem
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="block py-4 text-base text-center"
                    >
                      {item.name}
                    </NavItem>
                  </li>
                )
              )}
            {!isAuthLoading && <AuthButtons isLoggedIn={!!accessToken} />}
          </ul>
        </div>
      )}
    </header>
  );
};
