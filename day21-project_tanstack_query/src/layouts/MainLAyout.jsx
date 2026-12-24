import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLAyout = () => {
  return (
    <div className="p-2  bg-black">
      <Navbar />
      <div className="p-4 text-white bg-black">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLAyout;
