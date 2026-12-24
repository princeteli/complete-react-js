import React from "react";

const Navbar = ({ setToggle = () => {} ,setUpdateUser}) => {
  const handleCreateUser = () => {
    if (typeof setToggle === "function") {
      setUpdateUser({})
      setToggle((prev) => !prev);
    }
  };

  return (
    <div className="bg-gray-200 p-2 rounded-lg flex items-center justify-between">
      <h1 className="text-xl font-bold text-yellow-500">Logo</h1>
      <ul className="flex items-center gap-5 cursor-pointer">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <button
        onClick={handleCreateUser}
        className="bg-pink-300 py-2 px-4 rounded-lg cursor-pointer font-semibold"
      >
        Create User
      </button>
    </div>
  );
};

export default Navbar;
