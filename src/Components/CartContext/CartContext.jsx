import React, { createContext, useState, useContext } from "react";

// IMPORTANT: Create the context FIRST, outside of any component
const CartContext = createContext();

// Then create the provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});

  const addToCart = (productId, quantity = 1, options = {}) => {
    setCartItems((prev) => {
      const currentQuantity = prev[productId]?.quantity || 0;
      const currentOptions = prev[productId]?.options || {};

      return {
        ...prev,
        [productId]: {
          quantity: currentQuantity + quantity,
          options: { ...currentOptions, ...options },
          addedAt: new Date().toISOString(),
        },
      };
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const newItems = { ...prev };
      delete newItems[productId];
      return newItems;
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        quantity: newQuantity,
      },
    }));
  };

  const clearCart = () => {
    setCartItems({});
  };

  const getCartTotal = () => {
    return Object.keys(cartItems).length;
  };

  const getCartItemCount = () => {
    return Object.values(cartItems).reduce(
      (total, item) => total + (item?.quantity || 0),
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook for easier consumption
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Export the context itself
export { CartContext };
