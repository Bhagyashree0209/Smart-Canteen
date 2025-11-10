'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import type { MenuItem, OrderItem } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface CartContextType {
  cartItems: OrderItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const { toast } = useToast();

  const addToCart = (item: MenuItem) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.menuId === item.id);
      if (existingItem) {
        return prevItems.map(i =>
          i.menuId === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prevItems, { menuId: item.id, name: item.name, price: item.price, qty: 1 }];
    });
    toast({
        title: "Added to cart",
        description: `${item.name} has been added to your cart.`,
      })
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(i => i.menuId !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(i => (i.menuId === itemId ? { ...i, qty: quantity } : i))
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.qty, 0);
  const itemCount = cartItems.reduce((count, item) => count + item.qty, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
