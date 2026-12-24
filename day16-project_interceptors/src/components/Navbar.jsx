import React from "react";
import { useContext } from "react";
import { Auth } from "../context/AuthContext";
import { NavLink } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { handleLogOut } = useAuth();


 
  return (
    <div className="border-r border-gray-400 flex flex-col justify-between gap-10 p-3">
      <div className="flex flex-col gap-7">
        <h1 className="text-2xl font-semibold ml-5">Logo</h1>
        <div className="flex flex-col gap-7 items-center p-2">
          <NavLink
            className={({ isActive }) => {
              return isActive
                ? "border-1 bg-green-300 w-full text-center text-gray-600 rounded-lg px-2 p-1 font-semibold border-gray-500"
                : "border-b border-gray-500";
            }}
            to={"/home"}
            end
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => {
              return isActive
                ? "border-1 bg-green-300 w-full text-center text-gray-600 rounded-lg px-2 p-1 font-semibold border-gray-500"
                : "border-b border-gray-500";
            }}
            to={"/home/users"}
          >
            Users
          </NavLink>
          <NavLink
            className={({ isActive }) => {
              return isActive
                ? "border-1 bg-green-300 w-full text-center text-gray-600 rounded-lg px-2 p-1 font-semibold border-gray-500"
                : "border-b border-gray-500";
            }}
            to={"/home/products"}
          >
            Products
          </NavLink>
        </div>
      </div>

      <button
        className="py-3 bg-red-600 text-white rounded cursor-pointer"
        onClick={handleLogOut}
      >
        LogOut
      </button>
    </div>
  );
};

export default Navbar;
