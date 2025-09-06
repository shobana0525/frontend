import React, { useContext } from "react";
import { CartContext } from "./CartContext";

function CartPage() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty!</p>
      ) : (
        <div>
          {cartItems.map((item, index) => (
            <div key={index} style={{ marginBottom: "15px" }}>
              <img src={item.img} alt={item.name} width={100} />
              <p>{item.name}</p>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CartPage;
