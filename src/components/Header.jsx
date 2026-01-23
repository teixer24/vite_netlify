import React from "react";
import { NavLink } from "react-router-dom";

//

function Header() {
  //

  const activeStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
    color: "#161616",
  };

  //

  return (
    <>
      <header>
        <NavLink className="site-logo" to="/">
          #VansLife
        </NavLink>
        <nav>
          <NavLink
            to="host"
            style={({ isActive }) => (isActive ? activeStyle : null)}
          >
            Host
          </NavLink>
          <NavLink
            to="vans"
            style={({ isActive }) => (isActive ? activeStyle : null)}
          >
            Vans
          </NavLink>
          <NavLink
            to="about"
            style={({ isActive }) => (isActive ? activeStyle : null)}
          >
            About
          </NavLink>
        </nav>
      </header>
    </>
  );
}

//

export default Header;
