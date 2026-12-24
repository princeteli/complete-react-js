import React from "react";
import { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Navbar = () => {

const {setToggle}=useContext(MyShop)

  return (
    <div className="flex items-center justify-between bg-white p-4 text-gray-900 dark:bg-gray-900 dark:text-white">
      <h2>logo</h2>
      <div className="flex gap-4 text-gray-600 dark:text-gray-300">
        <p
          className="cursor-pointer"
          onClick={() => setToggle(true)}
        >
          Home
        </p>
        <p
          className="cursor-pointer"
          onClick={() => setToggle(false)}
        >
          Cards
        </p>
      </div>
      <button className="rounded bg-gray-200 px-4 py-2 text-gray-900 dark:bg-gray-700 dark:text-white">
        Log In
      </button>
    </div>
  );
};

export default Navbar;
