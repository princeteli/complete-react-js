import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";

const ProductCard = ({ product, isInCart }) => {
  const { setCartItems, incrementQuantity, dicrementQuantity } =
    useContext(MyStore);
  const { title, price, description, category, image, rating } = product;

  const addToCart = () => {
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    alert("Product ko cart me  add kar diya ");
  };

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center bg-gray-50 p-6">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition duration-300 hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium capitalize text-blue-700">
          {category}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <h2 className="mb-3 line-clamp-2 min-h-12 text-lg font-semibold text-gray-900">
          {title}
        </h2>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-2 text-sm">
          <span className="flex items-center gap-1 font-semibold text-gray-800">
            <span className="text-lg text-amber-400">★</span>
            {rating?.rate ?? 0}
          </span>

          <span className="text-gray-400">({rating?.count ?? 0} reviews)</span>
        </div>

        {/* Description */}
        <p className="mb-5 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {description}
        </p>

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-2xl font-bold text-gray-900">
            ${Number(price).toFixed(2)}
          </span>
          {(isInCart && isInCart.quantity !=0)? (
            <button className="w-full bg-gray-600 text-white flex items-center justify-between p-1 rounded-lg">
              {" "}
              <span onClick={()=>dicrementQuantity(product.id)} className=" text-xl bg-red-400 rounded-lg p-1 cursor-pointer">
                -
              </span>{" "}
              <span>{isInCart.quantity}</span>{" "}
              <span onClick={()=>incrementQuantity(product.id)} className="text-xl rounded-lg bg-green-400 p-1 cursor-pointer">
                +
              </span>
            </button>
          ) : (
            <button
              onClick={addToCart}
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
