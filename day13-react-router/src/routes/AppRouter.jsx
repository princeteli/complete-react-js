import React from "react";
import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Details from "../pages/Details";
import NestedAbout from '../pages/NestedAbout'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} >
      <Route path="details" element={<Details/>}/>
      </Route>
      <Route path="/about" element={<About />} >
      <Route path="nested" element={<NestedAbout/>}/>
      </Route>
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default AppRouter;
