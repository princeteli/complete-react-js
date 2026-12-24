import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { api } from "../../../config/axiosInstance";

export const loginUserAction = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      console.log("thunk action run...");
      let res = await api.post("/auth/login", credentials);
      toast.success("user login...");
      localStorage.setItem("accessToken", res.data.accessToken);
      console.log("login api res-> ", res.data);
      return res.data;
    } catch (error) {
      toast.error("Invalid email or password");
      return thunkApi.rejectWithValue("login faild");
    }
  },
);

export const hydrateUserAction = createAsyncThunk(
  "/auth/hydrate",
  async (_, thunkApi) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;

    try {
      const res = await api.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (error) {
toast.error("hydration  faild")
      return thunkApi.rejectWithValue("hydration  faild");
    }
  },
);
