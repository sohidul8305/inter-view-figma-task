import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkStyles = ({ isActive }) =>
    isActive
      ? "text-blue-700 font-semibold"
      : "text-gray-700 hover:text-blue-700 transition-colors";

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div
        className="
          navbar
          bg-white/70
          backdrop-blur-lg
          shadow-lg
          border border-white/40
          rounded-full
          px-6 py-3
          flex justify-between items-center
        "
      >
        {/* Left: Logo */}
        <div className="navbar-start">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold">
              C
            </div>
            <div className="leading-none">
              <p className="text-sm font-black text-blue-900 tracking-tight">
                CREATIVE HUB
              </p>
              <p className="text-[10px] font-semibold text-gray-400">
                IT AGENCY
              </p>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-8 text-sm font-medium">
            <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
            <li><NavLink to="/about" className={navLinkStyles}>About</NavLink></li>
            <li><NavLink to="/services" className={navLinkStyles}>Services</NavLink></li>
            <li><NavLink to="/projects" className={navLinkStyles}>Projects</NavLink></li>
            <li><NavLink to="/team" className={navLinkStyles}>Team</NavLink></li>
            <li><NavLink to="/contact" className={navLinkStyles}>Contact</NavLink></li>
          </ul>
        </div>

        {/* Right: Button */}
        <div className="navbar-end hidden lg:flex">
          <Link
            to="/quote"
            className="btn btn-primary bg-blue-700 hover:bg-blue-800 border-none rounded-full px-8 normal-case group"
          >
            Get A Quote
            <span className="ml-2 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[50] p-4 shadow bg-white/90 backdrop-blur-md rounded-xl w-56"
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li className="mt-2">
              <Link
                to="/quote"
                className="btn btn-primary w-full rounded-full"
              >
                Get A Quote
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
