import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
// import { CartContext } from "../Context/CartContext";

function Checkout() {
  const { cartItems } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="order-summary">
        <h3>Order Summary</h3>
        {cartItems.map((item) => (
          <div key={item.id}>
            {item.name} x {item.quantity} = ₹
            {item.price * item.quantity}
          </div>
        ))}
        <h4>Total: ₹{totalPrice}</h4>
      </div>

      <form className="checkout-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
