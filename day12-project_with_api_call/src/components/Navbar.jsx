import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";

const Navbar = () => {
  const {setToggle} = useContext(MyStore)
  return (
    <div className="flex items-center justify-between bg-white p-4 text-gray-900 dark:bg-gray-900 dark:text-white">
      <h2>logo</h2>
      <div className="flex gap-4 text-gray-600 dark:text-gray-300">
        <p onClick={()=>setToggle(true)} className="cursor-pointer ">Home</p>
        <p onClick={()=>setToggle(false)}  className="cursor-pointer">Cards</p>
      </div>
      <button className="rounded bg-gray-200 px-4 py-2 text-gray-900 dark:bg-gray-700 dark:text-white">
        Log In
      </button>
    </div>
  );
};

export default Navbar;
