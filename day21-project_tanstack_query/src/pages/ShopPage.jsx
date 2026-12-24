import { useEffect, useState } from "react";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import { useProducts2 } from "../hooks/productHook";

const Shop = () => {
  console.log("shop page rendering...");
  const {isLoading,filterProduct,filterProducts} = useProducts2()


  return (
    <div className="pt-5">
      <Filters filterProducts={filterProducts}  />
      <div className="grid grid-cols-4 gap-4 bg-black ">
        {isLoading
          ? Array.from({ length: 8 }).map((_, id) => (
              <ProductSkeleton key={id} />
            ))
          : filterProduct?.map((product) => {
              return <ProductCard key={product.id} product={product} />;
            })}
      </div>
    </div>
  );
};

export default Shop;
