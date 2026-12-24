import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { axiosInstance } from "../config/axiosInstence";

const ProductsPage = () => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  console.log(productsData);

  const getProductsData = async () => {
    try {
      let res = await axiosInstance.get("/products");
      setProductsData(res.data);
      setLoading(false);
    } catch (error) {}
  };

  useEffect(() => {
    getProductsData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-white text-lg">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-10">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Our Products</h1>
        <p className="mt-2 text-slate-400">Explore our latest collection</p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productsData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
