import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { loginUserApi } from "../api/authApi";
import {useDispatch} from 'react-redux'
import {addUser} from '../state/authSlice'
import { toast } from "react-toastify";


export const useAuth = () => {
  const navigate = useNavigate();
const dispatch =useDispatch()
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
      let res = await loginUserApi(data);
      dispatch(addUser(res))
      toast.success("user login...")
    } catch (error) {
      console.log("login api error isn handle login ",error)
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
