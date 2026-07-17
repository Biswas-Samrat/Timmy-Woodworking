import { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('tw_cart') || '[]'));
  const persist = (next) => { setItems(next); localStorage.setItem('tw_cart', JSON.stringify(next)); };
  const addItem = (product, quantity = 1) => {
    const next = [...items];
    const existing = next.find((item) => item._id === product._id);
    if (existing) existing.quantity += quantity;
    else next.push({ ...product, quantity });
    persist(next);
    toast.success('Added to cart');
  };
  const updateQty = (id, quantity) => persist(items.map((item) => item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const removeItem = (id) => persist(items.filter((item) => item._id !== id));
  const clearCart = () => persist([]);
  const buyNow = (product, navigate) => {
    persist([{ ...product, quantity: 1 }]);
    toast.success('Ready for checkout');
    navigate('/checkout');
  };
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal > 250 ? 0 : 24;
  const value = useMemo(() => ({ items, addItem, buyNow, updateQty, removeItem, clearCart, subtotal, shipping, total: subtotal + shipping }), [items, subtotal, shipping]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
