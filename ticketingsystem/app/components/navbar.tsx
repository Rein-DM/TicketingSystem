"use client";

import React from "react";

const Navbar = () => {
  return (
    <nav className="p-4 bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">Logo</div>
        <div className="space-x-6">
          <a href="#" className="text-gray-600 hover:text-blue-500 transition">
            Login
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-500 transition">
            Register
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
