import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

import { useAuth } from "../../hooks/auth/useAuth";
import { Logo } from "../atoms/Logo";
import { AuthButtons } from "../molecules/auth/AuthButtons";
import { NavItem } from "../molecules/NavItem";
import { NavDropdown } from "../molecules/NavDropdown";
import { useI18n } from "../../hooks/i18n/useI18n";
import { ThemeSwitcher } from "../molecules/ThemeSwitcher";
import { LanguageSwitcher } from "../molecules/LanguageSwitcher";
import { Button } from "../atoms/Button";
import { NotificationButton } from "../molecules/notification/NotificationButton";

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

  const { t } = useI18n();

  const mobileNavigation = [
    { name: t("header.cards"), to: "/cards" },
    { name: t("header.locations"), to: "/locations" },
    { name: t("header.episodes"), to: "/episodes" },
    { name: t("header.card-sets"), to: "/card-sets" },
    { name: t("header.auctions"), to: "/auctions" },
    { name: t("header.all-users"), to: "/users" },
    { name: t("header.chats"), to: "/chats" },
    { name: login, to: "/profile" },
    { name: t("header.my-transactions"), to: "/profile/transactions" },
  ];

  const navigation: menuItem[] = [
    {
      name: t("header.cards"),
      to: "/cards",
      submenu: [
        { name: t("header.locations"), to: "/locations" },
        { name: t("header.episodes"), to: "/episodes" },
        { name: t("header.card-sets"), to: "/card-sets" },
      ],
    },
    { name: t("header.auctions"), to: "/auctions" },
    { name: t("header.chats"), to: "/chats" },
    {
      name: login!,
      to: "/profile",
      submenu: [
        { name: t("header.my-cards"), to: "/profile/cards" },
        { name: t("header.my-card-sets"), to: "/profile/card-sets" },
        { name: t("header.my-transactions"), to: "/profile/transactions" },
        { name: t("header.all-users"), to: "/users" },
      ],
    },
  ];

  return (
    <header className="fixed top-0 navbar bg-gray-800 text-gray-200 light:bg-neutral-100 light:text-black shadow-md z-1000">
      <div className="container mx-auto flex items-center justify-between px-4 py-1">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden md:flex lg:space-x-2 md:space-x-0 ml-auto items-center">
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
          {accessToken && <NotificationButton />}

          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <AuthButtons isLoggedIn={!!accessToken} />
          )}

          <div className="flex md:gap-2 items-center">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden ml-auto">
          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <div className="flex gap-1 md:gap-2 items-center">
              {accessToken && <NotificationButton />}

              <LanguageSwitcher />
              <ThemeSwitcher />

              <Button onClick={() => setMenuOpen(!menuOpen)} variant="header">
                {menuOpen ? (
                  <XMarkIcon className="size-6 light:text-black" />
                ) : (
                  <Bars3Icon className="size-6 light:text-black" />
                )}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-gray-800 light:bg-neutral-50 border-t border-gray-700 z-10 shadow-lg">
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
