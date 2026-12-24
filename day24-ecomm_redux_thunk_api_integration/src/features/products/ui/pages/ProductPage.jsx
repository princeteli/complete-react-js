import React from "react";
import { useAllProducts } from "../../hooks/useProductHooks";
import ProductCart from "../components/ProductCart";
import ProductFilter from "../components/ProductFilter";

const ProductPage = () => {
  const { data, isPending, error } = useAllProducts();

  if (isPending) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="p-4 bg-white text-white">
        <ProductFilter/>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4">
        {data.products.map((product) => (
          <ProductCart key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
