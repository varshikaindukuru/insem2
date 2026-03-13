import React, { useState } from "react";
import ProductItem from "./ProductItem";
import CartSummary from "./CartSummary";

function Cart() {

  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 80000, quantity: 1 },
    { id: 2, name: "Phone", price: 20000, quantity: 1 },
    
  ]);

  const updateQuantity = (id, change) => {
    const updatedProducts = products.map(product =>
      product.id === id
        ? { ...product, quantity: Math.max(0, product.quantity + change) }
        : product
    );

    setProducts(updatedProducts);
  };

  // Derived state
  const subtotal = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div>

      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          updateQuantity={updateQuantity}
        />
      ))}

      <CartSummary subtotal={subtotal} tax={tax} total={total} />

    </div>
  );
}

export default Cart;