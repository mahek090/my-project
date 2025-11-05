import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-blue-600 border-b-2 border-blue-600 pb-1"
      : "hover:text-blue-600 transition";

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
      
        <Link to="/" className="text-2xl font-bold tracking-wide">
          LOGO
        </Link>

        <div className="hidden md:flex gap-20 font-medium bg-gray-50 rounded-2xl h-10 w-200 px-2 py-2">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>
          <NavLink to="/service" className={linkClasses}>
            Services
          </NavLink>
           <NavLink to="/event" className={linkClasses}>
            Events
          </NavLink>
          <NavLink to="/contact" className={linkClasses}>
            Contact
          </NavLink>
         <Link to="/login">
  <button className="mx-2 px-4 bg-blue-600 text-white rounded-2xl">
    LogIn
  </button>
</Link>

        </div>

      
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white flex flex-col gap-4 px-6 py-4 border-t font-medium shadow-md">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className={linkClasses}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className={linkClasses}
          >
            About
          </NavLink>
          <NavLink
            to="/services"
            onClick={() => setOpen(false)}
            className={linkClasses}
          >
            Services
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className={linkClasses}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
}




