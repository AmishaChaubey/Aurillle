import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Heart, Search } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Shop", path: "/shop" },
    { name: "Collections", path: "/collections" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
       { name: "Certificate", path: "/certificate" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#F8F4F2]/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-[32px] font-[600] text-[#B87A60] tracking-wide font-[PlayfairDisplay] cursor-pointer"
          style={{
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "1px",
          }}
        >
          Auríelle
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-[#4C3F36] text-[16px] font-[500]" style={{ fontFamily: "Inter, sans-serif" }}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `hover:text-[#B87A60] transition-colors ${
                    isActive ? "text-[#B87A60]" : ""
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="flex items-center space-x-5 text-[#4C3F36]">
          <Search className="w-5 h-5 cursor-pointer hover:text-[#B87A60] transition-colors" />
          <Heart className="w-5 h-5 cursor-pointer hover:text-[#B87A60] transition-colors" />
          <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-[#B87A60] transition-colors" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#4C3F36] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#F8F4F2] shadow-md px-6 py-4 text-center space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className="block py-2 text-[#4C3F36] hover:text-[#B87A60] transition-colors"
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
