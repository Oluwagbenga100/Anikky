"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("cart");
      if (stored) setCart(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  const cleanPrice = (price) => {
    if (typeof price === "number") return price;
    if (typeof price === "string") {
      const val = parseFloat(price.replace("$", "").trim());
      return isNaN(val) ? 0 : val;
    }
    return 0;
  };

  const addToCart = (item) => {
    const numericPrice = cleanPrice(item.price);
    setCart((prev) => {
      const existing = prev.find((p) => p.name === item.name);
      if (existing) {
        return prev.map((p) =>
          p.name === item.name ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, price: numericPrice, quantity: 1 }];
    });
  };

  const removeFromCart = (i) => setCart((prev) => prev.filter((_, x) => x !== i));

  const increaseQty = (i) =>
    setCart((prev) =>
      prev.map((item, idx) =>
        idx === i ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  const decreaseQty = (i) =>
    setCart((prev) =>
      prev.map((item, idx) =>
        idx === i && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, increaseQty, decreaseQty }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
