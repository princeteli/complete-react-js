
const ProductCard = ({ product }) => {
  return (
    <div className="group w-full rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-lg transition duration-300 hover:border-indigo-500/50 hover:-translate-y-1">

      {/* Product Image */}
      <div className="h-52 w-full rounded-xl bg-slate-800 flex items-center justify-center p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Category */}
      <div className="mt-4">
        <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium capitalize text-indigo-400">
          {product.category}
        </span>
      </div>

      {/* Product Title */}
      <h2 className="mt-3 text-base font-semibold text-white line-clamp-2 min-h-12">
        {product.title}
      </h2>

      {/* Description */}
      <p className="mt-2 text-sm leading-6 text-slate-400 line-clamp-2">
        {product.description}
      </p>

      {/* Rating */}
      <div className="mt-4 flex items-center gap-2">
        <span className="text-yellow-400">★</span>
        <span className="text-sm font-medium text-white">
          {product.rating.rate}
        </span>
        <span className="text-xs text-slate-500">
          ({product.rating.count} reviews)
        </span>
      </div>

      {/* Price & Button */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-700 pt-4">
        <div>
          <p className="text-xs text-slate-500">Price</p>
          <h3 className="text-xl font-bold text-white">
            ${product.price.toFixed(2)}
          </h3>
        </div>

        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500">
          View Details
        </button>
      </div>

    </div>
  );
};

export default ProductCard;
