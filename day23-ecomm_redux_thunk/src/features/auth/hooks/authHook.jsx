import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { loginUserAction } from "../state/authAction";

export const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const handleRegister = (data) => {
    console.log(data);
    navigate("/");
    reset();
  };


  const handleLogin = async (data) => {
    try {
      dispatch(loginUserAction(data));
    } catch (error) {
      console.log("login api error isn handle login ", error);
    }

    navigate("/main");
    reset();
  };

  return {
    register,
    handleSubmit,
    errors,
    reset,
    handleRegister,
    handleLogin,
  };
};
