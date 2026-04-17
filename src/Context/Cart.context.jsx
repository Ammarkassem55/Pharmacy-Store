import { createContext, useContext, useEffect, useState } from "react";
import { UserContext } from "./User.context";
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

export default function CartProvider({ children }) {
  const { user } = useContext(UserContext);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (!user) return;
    const storedCart = localStorage.getItem(`cart_${user.email}`);
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    } else {
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
  }, [cart, user]);

  useEffect(() => {
    if (!user) {
      setCart([]);
    }
  }, [user]);

  const deleteFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist.quantity === 1) {
        return prev.filter((item) => item.id !== product.id);
      }
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      );
    });
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, deleteFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
