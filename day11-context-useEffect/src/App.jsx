import React, { useContext, useEffect, useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Contect from "./components/Contact";
import { MyStore } from "./context/MyContext";
import axios from "axios";

const App = () => {
  const { count, setCount, toggle, setToggle } = useContext(MyStore);

  console.log("app rendering...");
  const [apiData,setApiData] = useState(null)
  console.log("api Data", apiData)

  let getData = async () => {
    let res = await axios.get("https://fakestoreapi.com/products");
    setApiData(res.data);
  };

  useEffect(()=>{
    getData()
  },[])
  

  return (
    <div>
      <h1>Hello - {count} </h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Home />
      <button onClick={() => setToggle((prev) => !prev)}>change toggle</button>
      {toggle ? <Contect /> : <About />}
    </div>
  );
};

export default App;
