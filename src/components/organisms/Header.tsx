import { NavLink, useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import clsx from "clsx";

import logo from "../../assets/img/Rick_and_Morty.svg";
import { useAuth } from "../../hooks/auth/useAuth";
import { useLogoutUserMutation } from "../../services/api/auth/auth.api";
import { useAppDispatch } from "../../store/hooks";
import { clearAuth } from "../../store/auth/auth.slice";
import { LoginModal } from "./auth/LoginModal";
import { RegisterModal } from "./auth/RegisterModal";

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
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-3">
          <img src={logo} alt="Logo" className="h-14" />
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden sm:flex space-x-6 ml-auto">
          {isAuthLoading ? (
            <div className="header_loader"></div>
          ) : (
            <>
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    clsx(
                      "rounded-md px-3 py-2 text-md font-medium transition-colors duration-200",
                      isActive ? "bg-gray-950/50" : "hover:bg-white/10"
                    )
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {/* Auth */}
              {login ? (
                <button
                  onClick={handleLogout}
                  className="rounded-md px-3 py-2 text-md font-medium transition-colors duration-200 hover:bg-white/10 cursor-pointer"
                >
                  Logout
                </button>
              ) : (
                <>
                  <LoginModal />
                  <RegisterModal />
                </>
              )}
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
        <div className="sm:hidden absolute top-full left-0 w-full bg-gray-800 border-t border-gray-700 z-10">
          <ul className="menu menu-sm px-2 py-2">
            {navigation.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      "block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200",
                      isActive ? "bg-gray-950/50" : "hover:bg-white/10"
                    )
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}

            {/* Auth */}
            {login ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 hover:bg-white/10"
                >
                  Logout
                </button>
              </li>
            ) : (
              <>
                <LoginModal />
                <RegisterModal />
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};
