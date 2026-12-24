import React from 'react'

const ProductsCard = ({ product,del }) => {
  return (
    <div  className="m-2 p-4 bg-gray-700 text-white rounded-xl flex flex-col gap-4 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-200">
      <div className="w-full h-48 overflow-hidden rounded-lg">
        <img
          className="w-full h-full object-cover"
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="flex flex-col gap-1 flex-1">
        <span className="text-xs uppercase tracking-wide text-blue-300">
          {product.category}
        </span>
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-base text-gray-300 line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xl font-bold">₹{product.price}</span>
        <button className="bg-blue-300 hover:bg-blue-400 text-gray-800 px-4 py-2 rounded-lg font-semibold cursor-pointer transition">
          Add to Cart
        </button>
         <button onClick={()=>del(product.id)} className="bg-red-300 hover:bg-red-400 text-gray-800 px-4 py-2 rounded-lg font-semibold cursor-pointer transition">
          Delete
        </button>
      </div>
    </div>
  )
}

export default ProductsCard