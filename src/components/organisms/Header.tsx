import { useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

import { useAuth } from "../../hooks/auth/useAuth";
import { useLogoutUserMutation } from "../../services/api/auth/auth.api";
import { useAppDispatch } from "../../store/hooks";
import { clearAuth } from "../../store/auth/auth.slice";
import { Logo } from "../atoms/Logo";
import { AuthButtons } from "../molecules/auth/AuthButtons";
import { NavItem } from "../molecules/NavItem";
import { UserBalance } from "../molecules/user/UserBalance";

export const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { login, isAuthLoading } = useAuth();

  const dispatch = useAppDispatch();
  const [logoutUser] = useLogoutUserMutation();

  const navigation = [{ name: login, to: "/profile" }];

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      dispatch(clearAuth());
      setMenuOpen(false);
      navigate("/");
    }
  };

  return (
    <header className="navbar bg-gray-800 text-gray-200 shadow-md relative">
      <div className="container mx-auto flex items-center justify-between px-4 py-1">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden sm:flex space-x-6 ml-auto">
          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <>
              <UserBalance />

              {navigation.map((item) => (
                <NavItem key={item.name} to={item.to}>
                  {item.name}
                </NavItem>
              ))}

              <AuthButtons login={login} handleLogout={handleLogout} />
            </>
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
            {navigation.map((item) => (
              <li key={item.name}>
                <NavItem
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-base text-center"
                >
                  {item.name}
                </NavItem>
              </li>
            ))}

            <AuthButtons login={login} handleLogout={handleLogout} />
          </ul>
        </div>
      )}
    </header>
  );
};
