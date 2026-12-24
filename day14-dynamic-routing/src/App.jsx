import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";



const App = () => {
  return (
    <div className="h-screen bg-gray-400 p-2">
      <Navbar />
      <AppRoutes/>
    </div>
  );
};

export default App;
