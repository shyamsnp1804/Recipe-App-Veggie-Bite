import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FaLeaf } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? "text-yellow-300" : "hover:text-yellow-300";

  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold flex gap-3">
        {" "}
        <FaLeaf className="text-white-500 mt-2" />
        VeggieBite
      </h1>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-4">
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/recipes" className={linkClass}>
          Recipes
        </NavLink>
        <NavLink to="/create" className={linkClass}>
          Create
        </NavLink>
        <NavLink to="/favourite" className={linkClass}>
          Favourites
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden focus:outline-none"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Links */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-green-700 text-white flex flex-col items-start px-6 py-4 space-y-3 md:hidden shadow-md z-50">
          <NavLink
            to="/"
            className={linkClass}
            end
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/recipes"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Recipes
          </NavLink>
          <NavLink
            to="/create"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Create
          </NavLink>
          <NavLink
            to="/favourite"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Favourites
          </NavLink>
          <NavLink
            to="/about"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
