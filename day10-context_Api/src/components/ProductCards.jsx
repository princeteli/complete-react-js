import React from "react";
import { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const ProductCards = ({ product }) => {
  const { title, price, description, category, image, rating } = product;

  const {setCard}=useContext(MyShop)

  return (
    <article className="flex  h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-gray-500 transition-shadow hover:shadow-lg">
      {/* Image */}
      <div className="flex h-56 items-center justify-center bg-gray-500 p-6">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-gray-300 px-2.5 py-0.5 text-xs capitalize text-gray-600">
          {category}
        </span>

        <h3 className="line-clamp-2 text-base font-semibold text-white">
          {title}
        </h3>

        <p className="line-clamp-3 text-sm text-white">{description}</p>

        <span className="text-xs text-yellow-400">
          Rating: {rating.rate} ({rating.count} reviews)
        </span>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-green-400">
            ${price.toFixed(2)}
          </span>
          <button
          onClick={()=>setCard(prev=>[...prev, product])}
            className="rounded-lg  cursor-pointer bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCards;