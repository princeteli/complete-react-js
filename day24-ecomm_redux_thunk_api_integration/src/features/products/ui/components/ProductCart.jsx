import React from 'react'

const ProductCart = ({product}) => {
  return (
    <article className="w-full max-w-sm overflow-hidden rounded-xl border-2 border-gray-300 bg-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:border-blue-500 hover:shadow-xl">
      <img
        className="h-48 w-full object-cover"
        src={product.thumbnail || product.images?.[0]}
        alt={product.title}
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-900">{product.title}</h2>
        <p className="mt-1 text-sm text-gray-500">{product.brand} • {product.category}</p>
        <p className="mt-3 line-clamp-3 text-sm text-gray-700">{product.description}</p>

        <p className="mt-4 text-lg font-bold text-green-600">${product.price.toFixed(2)}</p>
        <p className="mt-2 text-sm text-amber-600">Rating: {product.rating} / 5</p>
        <p className="mt-1 text-sm text-gray-600">{product.availabilityStatus} ({product.stock} in stock)</p>

        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCart
