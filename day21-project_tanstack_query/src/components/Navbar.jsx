import React from "react";
import { NavLink } from "react-router";
import {  LogOut } from 'lucide-react';

const activePath = ({ isActive }) => {
  return isActive ? "text-yellow-400" : "";
};

const Navbar = () => {
  return (
    <div className="flex justify-between p-2 bg-gray-400 text-white">
      <h1 className="text-xl font-semibold">SkyMat</h1>
      <div className="flex items-center gap-5">
        <NavLink className={activePath} to="/main" end>
          Home
        </NavLink>
        <NavLink className={activePath} to="/main/shop">
          Shop
        </NavLink>
        <NavLink className={activePath} to="/main/about">
          About
        </NavLink>
      </div>
      <div className="flex items-center gap-5">
        <h2>Hey , dev</h2>
        <button>Cart</button>
        <LogOut className="text-red-400 cursor-pointer" size={18}/>
      </div>
    </div>
  );
};

export default Navbar;
