
import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="main-navbar">
      <ul className="navbar-menu">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/noticeboard">Notice Board</NavLink>
        </li>

        <li>
          <NavLink to="/login">Login</NavLink>
        </li>

        <li>
          <NavLink to="/register">Registration</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
