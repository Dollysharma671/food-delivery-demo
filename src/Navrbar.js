import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/cart" className="cart-icon">
        🛒 Cart
        {totalItems > 0 && (
          <span className="badge">{totalItems}</span>
        )}
      </Link>
    </nav>
  );
}

export default Navbar;
