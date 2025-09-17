// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";  // ✅ Create a CSS file for styling

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left side: Profile / Name */}
      <div className="navbar-left">
        <h2>My Profile</h2> {/* ✅ Replace with your name */}
      </div>

      {/* Right side: Links */}
      <div className="navbar-right">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/portfolio">Portfolio</Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
