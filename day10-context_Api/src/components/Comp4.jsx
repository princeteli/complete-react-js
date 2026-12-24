import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";

const Comp4 = () => {
  const contextData = useContext(MyStore);
  console.log(contextData)
  return (
    <div>
      <h1>this is component 4 </h1>
    </div>
  );
};

export default Comp4;
