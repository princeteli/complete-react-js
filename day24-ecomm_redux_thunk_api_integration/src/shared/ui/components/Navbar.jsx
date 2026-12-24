import React from "react";
import { NavLink } from "react-router";
import { Box, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-400 text-white">
      <h1 className="text-xl font-bold">logo</h1>
      <div className="flex gap-4">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "hover:underline"
          }
          
          to={"/main"}
          end
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "hover:underline"
          }
          to={"/main/product"}
        >
          Shop
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-yellow-500" : "hover:underline"
          }
          to={"/main/about"}
        >
          About
        </NavLink>
      </div>

      <div className="flex gap-4 items-center">
        <NavLink
          to={"/main/cart"}
          className="flex gap-2 items-center hover:underline"
        >
          <ShoppingCart />
        </NavLink>

        <NavLink
          to={"/main/order"}
          className="flex gap-2 items-center hover:underline"
        >
          <Box />
        </NavLink>
        <button className="hover:underline bg-red-500 text-white py-2 px-4 rounded cursor-pointer">
          logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
