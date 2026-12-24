import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App.jsx";
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Services from "../pages/Services.jsx";
import Navbar from "../components/Navbar.jsx";
import MainLayout from "../layout/mainLayout.jsx";

const AppRoutes = () => {
  const router = createBrowserRouter([
    // {
    //   path: "/",
    //   element: <App />,
    //   children: [
    //     { path: "/home", element: <Home /> },
    //     { path: "/about", element: <About /> },
    //     { path: "/services", element: <Services /> },
    //   ],
    // },

    {
      path: "/",
      element: <MainLayout />,
      children: [
        { path: "", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "services", element: <Services /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
