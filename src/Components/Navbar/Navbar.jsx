import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/Createhub,jpg.webp";

const Navbar = () => {
  const navLinkStyles = ({ isActive }) =>
    isActive
      ? "text-blue-700 font-semibold"
      : "text-gray-700 hover:text-blue-700 transition-colors";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div
        className="
          bg-white/70
          backdrop-blur-lg
          shadow-lg
          border border-white/40
          rounded-full
          px-4 sm:px-6
          py-2 sm:py-3
          flex items-center justify-between
        "
      >
        {/* ================= LOGO ================= */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Creative Hub Logo"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
          />
          <div className="leading-none hidden xs:block">
            <p className="text-sm font-black text-blue-900 tracking-tight">
              CREATIVE HUB
            </p>
            <p className="text-[10px] font-semibold text-gray-400">
              IT AGENCY
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <ul className="hidden lg:flex gap-8 text-sm font-medium">
          <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
          <li><NavLink to="/about" className={navLinkStyles}>About</NavLink></li>
          <li><NavLink to="/services" className={navLinkStyles}>Services</NavLink></li>
          <li><NavLink to="/projects" className={navLinkStyles}>Projects</NavLink></li>
          <li><NavLink to="/team" className={navLinkStyles}>Team</NavLink></li>
          <li><NavLink to="/list_member" className={navLinkStyles}>List Member</NavLink></li>
          <li><NavLink to="/contact" className={navLinkStyles}>Contact</NavLink></li>
        </ul>

        {/* ================= DESKTOP BUTTON ================= */}
        <div className="hidden lg:flex">
          <Link
            to="/team"
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-full text-sm font-semibold transition group"
          >
            Get A Quote
            <span className="ml-2 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-sm">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>

          <ul
            tabIndex={0}
            className="
              menu menu-sm
              dropdown-content
              mt-3
              p-4
              shadow
              bg-white/95
              backdrop-blur-md
              rounded-xl
              w-56
              z-50
            "
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li className="mt-3">
              <Link
                to="/service"
                className="bg-blue-700 text-white w-full text-center py-2 rounded-full text-sm font-semibold"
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
