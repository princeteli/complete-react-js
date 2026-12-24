import React, { useContext, useEffect } from "react";
import { MyStore } from "../context/MyContext";
import axios from "axios";
import ProductsCard from "../components/ProductsCard";

const Home = () => {
  let { products, setProducts } = useContext(MyStore);

  const getProducts = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");

      setProducts(res.data);
    } catch (error) {
      console.log("error in api", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-5 bg-gray-400">
      {products.map((elem) => {
        return <ProductsCard key={elem.id} product={elem} />;
      })}
    </div>
  );
};

export default Home;
