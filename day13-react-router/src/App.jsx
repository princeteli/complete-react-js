import React, { useState } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Routes, Route, NavLink } from "react-router";
import Navbar from "./components/Navbar";
import AppRouter from "./routes/AppRouter";

const App = () => {
  const [toggle, setToggle] = useState("home");

  return (
    <div className="h-screen bg-gray-400 p-4">
      {/* <nav className="flex items-center justify-between p-4 bg-gray-500 text-white">
        <h1>Logo</h1> */}

      {/* <div className="flex items-center justify-between gap-5">
          <p onClick={() => setToggle("home")}>Home</p>
          <p onClick={() => setToggle("about")}>About</p>
          <p onClick={() => setToggle("contact")}>Contact</p>
        </div> */}

      {/* <div className="flex items-center justify-between gap-5">
          <NavLink to={'/'}>Home</NavLink>
          <NavLink to={'/about'}>About</NavLink>
          <NavLink to={'/contact'}>Contact</NavLink>
        </div>
        <button>Login</button>
      </nav> */}
      {/* this is BRUTE FORCE METHOD */}
      {/* <div>
        {toggle === "home" && <Home />}
        {toggle === "about" && <About />}
        {toggle === "contact" && <Contact />}
      </div> */}

      {/* <div>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </div> */}

      <Navbar />
      <AppRouter/>
    </div>
  );
};

export default App;
