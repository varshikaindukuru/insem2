import React from "react";

function CartSummary({ subtotal, tax, total }) {

  return (
    <div style={{
      borderTop: "2px solid black",
      marginTop: "20px",
      paddingTop: "10px"
    }}>

      <h2>Cart Summary</h2>

      <p>Subtotal: ₹{subtotal}</p>

      <p>Tax (5%): ₹{tax.toFixed(2)}</p>

      <h3>Grand Total: ₹{total.toFixed(2)}</h3>

    </div>
  );
}

export default CartSummary;