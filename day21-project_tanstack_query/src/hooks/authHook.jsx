import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();

  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );

  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleRegister = (data) => {
    let arr = [...registeredUsers, data];
    setRegisteredUsers(arr);
    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    toast.success("user registered...");
    reset();
    navigate("/");
  };

  const handleLogin = (data) => {
    let user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });
    if (!user) {
      toast.error("invalid email and password...!");
      return;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    dispatch(addUser(user));
    toast.success("user logged in...");
    reset();
  };
  return {
    navigate,
    register,
    handleSubmit,
    errors,
    handleRegister,
    handleLogin,
  };
};
