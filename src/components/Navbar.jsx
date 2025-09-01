import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🌿 Mythos</div>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#lore">Lore</a></li>
        <li><a href="#powers">Powers</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
