import React, { useState } from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  const [checkout, setCheckout] = useState(false);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  if (checkout) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Thanks for purchasing!</h2>
        <p>Your total amount is Rs. {totalPrice}. Please pay while receiving the order.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cart Page</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div key={index} style={{
              border: "1px solid #ddd",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "5px"
            }}>
              <h3>{item.name}</h3>
              <p>Rs. {item.price}</p>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <h3>Total Price: Rs. {totalPrice}</h3>
          <button onClick={() => setCheckout(true)}>Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;
