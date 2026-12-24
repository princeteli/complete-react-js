import { useQuery } from "@tanstack/react-query";
import { getAllProductApi } from "../api/ProductApis";

export const useAllProducts = () => {
  let { data, isPending, error } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProductApi,
  });

  console.log("data from useAllProducts", data);
  return { data, isPending, error };
};
