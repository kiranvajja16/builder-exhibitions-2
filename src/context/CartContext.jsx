
import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('builder-quote-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('builder-quote-cart', JSON.stringify(cartItems));
  }, [cartItems]);


function addToCart(product) {
  const cartId = [
    product.id,
    product.size,
    product.finish,
    product.color,
  ].join('-');

  setCartItems((items) => {
    const existing = items.find((item) => item.cartId === cartId);

    if (existing) {
      return items.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: item.quantity + product.quantity }
          : item
      );
    }

    return [...items, { ...product, cartId }];
  });
}

function removeFromCart(cartId) {
  setCartItems((items) =>
    items.filter((item) => item.cartId !== cartId)
  );
}

function updateQuantity(cartId, quantity) {
  setCartItems((items) =>
    items.map((item) =>
      item.cartId === cartId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    )
  );
}


  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}
