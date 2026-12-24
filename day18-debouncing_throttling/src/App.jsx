import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  // state for products
  const [products, setProducts] = useState([]);
  //state for seach products
  const [search, setSearch] = useState(null);
  // get product function
  const getProductsData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("product api error", error);
    }
  };

  // filtered function for seach products
  const filteredData = () => {
    console.log("filtered data run...");
    let result = products.filter((val) => {
      return val.title.toLowerCase().includes(search.toLowerCase());
    });
    setProducts(result);
  };

  // use effect for get product funtion
  useEffect(() => {
    getProductsData();
  }, []);

  // use effect for filtered data function
  /// ye hai debouncing ka code logic 
  useEffect(() => {
    if (!search) return;
    let timeOut = setTimeout(() => {
      filteredData();
    }, 700);

    return ()=>clearTimeout(timeOut)
  }, [search]);



  return (
    <div>
      <h1>Debouncing...</h1>
      <input
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Search Product..."
      />

      {products.map((elem) => {
        return <h2 key={elem.id}>{elem.title}</h2>;
      })}
    </div>
  );
};

export default App;
