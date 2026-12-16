import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span>SPORTS<span className="brand-accent">KART</span><small>GEAR UP. GET OUT.</small></span>
        </NavLink>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
          <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
          <NavLink to="/login" onClick={closeMenu}>Sign in</NavLink>
          <NavLink className="nav-join" to="/signup" onClick={closeMenu}>Join the club <span aria-hidden="true">↗</span></NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
