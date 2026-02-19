import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
// import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div style={{ padding: "40px" }}>
      <h2>🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px",
                padding: "10px",
                border: "1px solid #ddd",
              }}
            >
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>

              <div>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span style={{ margin: "0 10px" }}>
                  {item.quantity}
                </span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <div>
                <p>₹{item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <hr />
          <h2>Total: ₹{totalPrice}</h2>
          <button style={{ padding: "10px 20px" }}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
