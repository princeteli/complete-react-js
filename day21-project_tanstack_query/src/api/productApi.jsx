import { axiosInstance } from "../config/axiosInstance";
export const getProductDataApi = async () => {
  console.log("api call...")
  try {
    let res = await axiosInstance("/products");
    return res.data.products;
  } catch (error) {
    console.log("product api error->", error);
  }
};
