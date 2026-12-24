import React from "react";
import { useContext } from "react";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const Navbar = () => {
  const { setLoggedInUser } = useContext(Auth);
  const nav = useNavigate();

  const handleLogOut = () => {
    setLoggedInUser(null);
    localStorage.setItem("loggedInUser", JSON.stringify(null));
    nav("/");
  };
  return (
    <div>
      <h1>Logo</h1>
      <div>
        <p>Home</p>
        <p>About</p>
      </div>
      <button onClick={handleLogOut}>LogOut</button>
    </div>
  );
};

export default Navbar;
