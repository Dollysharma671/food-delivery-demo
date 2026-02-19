import React from "react";
import { ShoppingCart, Search } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-500 cursor-pointer">
          FoodHub
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-1/3">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search food..."
            className="bg-transparent outline-none ml-2 w-full"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link to="/cart"><ShoppingCart className="cursor-pointer hover:text-orange-500 transition" /></Link>
          <Link to="/login" className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
