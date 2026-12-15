// F2 · Cart & Checkout · Week 9 · one cart shared by every page.
// In main.jsx:  <CartProvider><App /></CartProvider>
// In any page:  const { cart, addToCart, removeFromCart, clearCart } = useCart();
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider(props) {
  // TODO: start from localStorage ("cart") instead of []
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // TODO: save the cart in localStorage whenever it changes
  }, [cart]);

  function addToCart(product) {
    // TODO: already there -> qty + 1 (max 5); else add { productId, name, price, qty: 1 }
  }

  function removeFromCart(productId) {
    // TODO
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {props.children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
