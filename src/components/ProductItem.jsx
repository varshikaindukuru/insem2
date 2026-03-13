import React from "react";
import QuantityControls from "./QuantityControls";

function ProductItem({ product, updateQuantity }) {

  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <h3>{product.name}</h3>

      <p>Price: ₹{product.price}</p>

      <QuantityControls
        quantity={product.quantity}
        onIncrease={() => updateQuantity(product.id, 1)}
        onDecrease={() => updateQuantity(product.id, -1)}
      />

      <p>Item Total: ₹{product.price * product.quantity}</p>

    </div>
  );
}

export default ProductItem;