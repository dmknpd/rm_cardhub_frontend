import { NavLink } from "react-router-dom";

import logo from "../../assets/img/Rick_and_Morty.svg";

export const Logo = () => (
  <NavLink to="/" className="flex items-center space-x-3">
    <img src={logo} alt="Logo" className="h-10 md:h-14" />
  </NavLink>
);
