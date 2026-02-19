import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="text-xl font-bold">FoodHub</h3>
          <p className="mt-4 text-gray-400">
            Delivering happiness at your doorstep.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p>Email: support@foodhub.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <Facebook className="cursor-pointer hover:text-orange-500" />
            <Instagram className="cursor-pointer hover:text-orange-500" />
            <Twitter className="cursor-pointer hover:text-orange-500" />
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-8">
        © 2026 FoodHub. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
