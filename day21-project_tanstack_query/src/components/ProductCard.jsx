
import React from "react";
import { ShoppingCart, Star, Heart, Truck } from "lucide-react";

const ProductCard = ({ product }) => {
  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    availabilityStatus,
    images,
    brand,
    category,
    shippingInformation,
  } = product;

  const discountedPrice = (
    price - (price * discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 text-white shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center bg-zinc-800 p-6">

        <img
          src={images[0]}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-300 hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">
          {availabilityStatus}
        </span>

        <span className="absolute right-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold">
          -{discountPercentage}%
        </span>

        <button className="absolute bottom-4 right-4 rounded-full bg-zinc-900 p-2 hover:bg-zinc-700">
          <Heart size={19} />
        </button>
      </div>

      {/* Product Details */}
      <div className="space-y-4 p-5">

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-violet-400">
            {brand}
          </span>

          <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-400">
            {category}
          </span>
        </div>

        <div>
          <h2 className="text-xl font-bold tracking-tight">
            {title}
          </h2>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-400">
            {description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-semibold">{rating}</span>
          </div>

          <span className="text-xs text-zinc-500">
            Customer Rating
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end gap-3">
          <span className="text-2xl font-bold">
            ${discountedPrice}
          </span>

          <span className="pb-1 text-sm text-zinc-500 line-through">
            ${price}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <Truck size={16} />
          <span>{shippingInformation}</span>
        </div>

        {/* Add to Cart */}
        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 font-semibold transition hover:bg-violet-500 active:scale-95">
          <ShoppingCart size={18} />
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
