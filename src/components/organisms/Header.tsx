import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

import { useAuth } from "../../hooks/auth/useAuth";
import { Logo } from "../atoms/Logo";
import { AuthButtons } from "../molecules/auth/AuthButtons";
import { NavItem } from "../molecules/NavItem";
import { NavDropdown } from "../molecules/NavDropdown";

interface menuItem extends navItem {
  submenu?: navItem[];
}

interface navItem {
  name: string;
  to: string;
}

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { login, isAuthLoading, accessToken } = useAuth();

  const mobileNavigation = [
    { name: "Cards", to: "/cards" },
    { name: "Locations", to: "/locations" },
    { name: "Episodes", to: "/episodes" },
    { name: "Card Sets", to: "/card-sets" },
    { name: "Auctions", to: "/auctions" },
    { name: "Users", to: "/users" },
    { name: "Chats", to: "/chats" },
    { name: login, to: "/profile" },
    { name: "My Transactions", to: "/profile/transactions" },
  ];

  const navigation: menuItem[] = [
    {
      name: "Cards",
      to: "/cards",
      submenu: [
        { name: "Locations", to: "/locations" },
        { name: "Episodes", to: "/episodes" },
        { name: "Card Sets", to: "/card-sets" },
      ],
    },
    { name: "Auctions", to: "/auctions" },
    { name: "Chats", to: "/chats" },
    {
      name: login!,
      to: "/profile",
      submenu: [
        { name: "Profile", to: "/profile" },
        { name: "My Cards", to: "/profile/cards" },
        { name: "My Card Sets", to: "/profile/card-sets" },
        { name: "My Transactions", to: "/profile/transactions" },
        { name: "Users", to: "/users" },
      ],
    },
  ];

  return (
    <header className="fixed top-0 navbar bg-gray-800 text-gray-200 shadow-md z-1000">
      <div className="container mx-auto flex items-center justify-between px-4 py-1">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-2 ml-auto">
          {login &&
            navigation.map((item: menuItem) => {
              if (item.submenu) {
                return (
                  <NavDropdown
                    key={item.name}
                    title={item.name}
                    to={item.to}
                    items={item.submenu}
                  />
                );
              }
              return (
                <NavItem key={item.name} to={item.to}>
                  {item.name}
                </NavItem>
              );
            })}

          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <AuthButtons isLoggedIn={!!accessToken} />
          )}
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden ml-auto">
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
        <div className="md:hidden absolute top-full left-0 w-full bg-gray-800 border-t border-gray-700 z-10 shadow-lg">
          <ul className="menu menu-sm px-2 py-2 w-full">
            {login &&
              mobileNavigation.map((item) => (
                <li key={item.name}>
                  <NavItem
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-xl text-center"
                  >
                    {item.name}
                  </NavItem>
                </li>
              ))}

            <AuthButtons isLoggedIn={!!accessToken} className="text-xl" />
          </ul>
        </div>
      )}
    </header>
  );
};
