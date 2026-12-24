import React from "react";
import { useProduct, useProducts2 } from "../hooks/productHook";

const Filters = ({filterProducts}) => {


  return (
    <div className="p-2 m-5 flex justify-between  items-center w-full">
      <div className="w-full">
        <input
        onChange={(e)=>filterProducts(e.target.value)}
          className="m-3 w-[80%]"
          type="text "
          placeholder="Search Products ..."
        />
        <button className="bg-blue-300 p-2 rounded-lg ">search</button>
      </div>
      <div className="">
        <span>Select Categories</span>
        <select className="p-3 bg-white text-black rounded border-0 outline-0">
          <option value="groceries">Groceries</option>
          <option value="beauty">Beauty</option>
          <option value="furniture">Furniture</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
