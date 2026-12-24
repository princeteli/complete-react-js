import React from "react";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";

const App = () => {
  return (
    <div>
      <Navbar/>
      <h1>App</h1>
      <Outlet/>
    </div>
  );
};

export default App;
