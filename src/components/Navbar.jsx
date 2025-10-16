// src/components/Navbar.jsx
import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between py-3 px-6 bg-white border-b">
      {/* Logo */}
      <div className="flex items-center gap-2 p-2">
        {/* Logo icon (Placeholder) */}
        <span className="text-3xl text-orange-500 font-bold">&#10003;</span>
        <span className="text-3xl font-bold">Click24<sup className="text-lg align-super">®</sup></span>
      </div>
      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <div className="relative group">
          <button className="font-medium hover:text-orange-600 flex items-center gap-1">
            Product &amp; Solutions <span>&#9660;</span>
          </button>
          {/* Dropdown (optional) */}
        </div>
        <div className="relative group">
          <button className="font-medium hover:text-orange-600 flex items-center gap-1">
            Services <span>&#9660;</span>
          </button>
        </div>
        <a href="#" className="font-medium hover:text-orange-600">
          Pricing
        </a>
        <div className="relative group">
          <button className="font-medium hover:text-orange-600 flex items-center gap-1">
            Resources <span>&#9660;</span>
          </button>
        </div>
        <a href="#" className="font-medium hover:text-orange-600">
          Contact
        </a>
      </div>
      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button className="border-2 border-black rounded-xl px-5 py-2 font-medium hover:bg-orange-50 transition">
          Request Free Trial
        </button>
        <div className="flex items-center border rounded-xl px-2 py-1 gap-2">
          <span className="text-lg">🇺🇸</span>
          <span>EN</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;