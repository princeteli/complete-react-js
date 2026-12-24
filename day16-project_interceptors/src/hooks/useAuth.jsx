import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";

export const useAuth = () => {
  const { registeredUsers, setRegisteredUsers, setLoggedInUser } =
    useContext(Auth);

  const navigate = useNavigate();
  const {
    handleSubmit,
    formState: { errors },
    register,
    reset,
  } = useForm();

  //  login logic
  const loginFormSubmit = (data) => {
    let user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      alert("Email and Password is In valid ...");
      return;
    }
    setLoggedInUser(user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert("User LoggedIn successfully...");
    nav("/home");
    reset();
  };

  // register logic
  const registerFormSubmit = (data) => {
    let arr = [...registeredUsers, data];
    setRegisteredUsers(arr);
    localStorage.setItem("registeredUser", JSON.stringify(arr));
    setLoggedInUser(data);
    localStorage.setItem("loggedInUser", JSON.stringify(data));
    alert("User register successfully...");
    nav("/home");
    reset();
  };

  const handleLogOut = () => {
    setLoggedInUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return {
    loginFormSubmit,
    registerFormSubmit,
    handleSubmit,
    errors,
    register,
    reset,
    navigate,
    handleLogOut
  };
};
