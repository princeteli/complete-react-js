import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://fakestoreapi.com",
});

axiosInstance.interceptors.response.use(
  (responce) => {
    console.log("axios Instencetor ->", responce);
    return responce
  },
  (error) => {
    console.log(error);
  },
);
