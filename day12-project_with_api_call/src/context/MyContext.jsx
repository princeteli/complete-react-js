import { createContext, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [toggle, setToggle] = useState(true);
  const [cartItems, setCartItems] = useState([]);

  const incrementQuantity = (id) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        return item.id == id ? { ...item, quantity: item.quantity + 1 } : item;
      });
    });
  };

  const dicrementQuantity = (id) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        return item.id == id ? { ...item, quantity: item.quantity - 1 } : item;
      });
    });
  };
  return (
    <MyStore.Provider
      value={{
        products,
        setProducts,
        toggle,
        setToggle,
        cartItems,
        setCartItems,
        incrementQuantity,
        dicrementQuantity,
      }}
    >
      {children}
    </MyStore.Provider>
  );
};
