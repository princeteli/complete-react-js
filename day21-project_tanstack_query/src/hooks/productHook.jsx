import { useQuery } from "@tanstack/react-query";
import { getProductDataApi } from "../api/productApi";
import { useEffect, useState } from "react";

export const useProduct = () => {
  const [filterProductData, setFilterProductData] = useState(null);

  let { data, isPending } = useQuery({
    queryKey: ["products"],
    queryFn: getProductDataApi,
    staleTime: 10000,
  });

  let filterProducts = (searchParems) => {
    let filterData = data.filter((val) =>
      val.title.toLowerCase().includes(searchParems.toLowerCase()),
    );

    if (filterData) {
      setFilterProductData(filterData);
    }
  };

  useEffect(() => {
    setFilterProductData(data);
  }, [data]);

  return {
    data,
    isPending,
    filterProducts,
    filterProductData,
  };
};

export const useProducts2 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [productData, setProductData] = useState([]);
  const [filterProduct, setFilterProduct] = useState([]);

  const getProduct = async () => {
    let data = await getProductDataApi();
    setProductData(data);
    setFilterProduct(data);
    setIsLoading(false);
  };

  let filterProducts = (searchParems) => {
    let filterData = productData.filter((val) =>
      val.title.toLowerCase().includes(searchParems.toLowerCase()),
    );

    if (filterData) {
      setFilterProduct(filterData);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return {
    isLoading,
    filterProduct,
    filterProducts,
  };
};
