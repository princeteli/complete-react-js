import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import axios from "axios";
import ProductCard from "./components/ProductCards";
import CartScreen from "./pages/CartScreen";
import { MyStore } from "./context/MyContext";
const App = () => {
  const { toggle, products, setProducts, cartItems } = useContext(MyStore);

  const getProductData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getProductData();
  }, []);

  return (
    <div className="h-screen p-2 flex flex-col gap-4">
      <Navbar />

      {toggle ? (
        <div className="grid grid-cols-4 gap-4">
          {products.map((product) => {
            let isInCart = cartItems.find((item) => item.id === product.id);
            return (
              <ProductCard
                product={product}
                key={product.id}
                isInCart={isInCart}
              />
            );
          })}
        </div>
      ) : (
        <div className="">
          <CartScreen />
        </div>
      )}
    </div>
  );
};

export default App;
