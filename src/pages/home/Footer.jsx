import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#F3ECE8] pt-16 pb-10 px-6 border-t border-[#E1D5D0]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand Section */}
        <div>
          <h2
            className="text-3xl font-semibold text-[#B87A60] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Auríelle
          </h2>
          <p
            className="text-[#6E615C] text-sm leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Auríelle celebrates the beauty of purity. Every formula blends nature and science to enhance your skin’s natural glow.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3
            className="text-xl font-semibold text-[#4C3F36] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Quick Links
          </h3>
          <ul className="space-y-2 text-[#6E615C] text-sm">
            <li><Link to="/" className="hover:text-[#B87A60]">Home</Link></li>
            <li><Link to="/shop" className="hover:text-[#B87A60]">Shop</Link></li>
            <li><Link to="/collections" className="hover:text-[#B87A60]">Collections</Link></li>
            <li><Link to="/about" className="hover:text-[#B87A60]">About</Link></li>
            <li><Link to="/contact" className="hover:text-[#B87A60]">Contact</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3
            className="text-xl font-semibold text-[#4C3F36] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Customer Care
          </h3>
          <ul className="space-y-2 text-[#6E615C] text-sm">
            <li><Link to="/faq" className="hover:text-[#B87A60]">FAQ</Link></li>
            <li><Link to="/shipping" className="hover:text-[#B87A60]">Shipping Info</Link></li>
            <li><Link to="/returns" className="hover:text-[#B87A60]">Returns & Refunds</Link></li>
            <li><Link to="/privacy" className="hover:text-[#B87A60]">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-[#B87A60]">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3
            className="text-xl font-semibold text-[#4C3F36] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact Us
          </h3>
          <p className="text-[#6E615C] text-sm mb-2">Email: support@aurielle.com</p>
          <p className="text-[#6E615C] text-sm mb-2">Phone: +91 9988776600</p>

          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-[#B87A60] text-xl hover:text-[#8F5A45]">🌸</a>
            <a href="#" className="text-[#B87A60] text-xl hover:text-[#8F5A45]">💖</a>
            <a href="#" className="text-[#B87A60] text-xl hover:text-[#8F5A45]">✨</a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-12 text-center text-[#6E615C] text-sm border-t border-[#E1D5D0] pt-6">
        © {new Date().getFullYear()} Auríelle. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
