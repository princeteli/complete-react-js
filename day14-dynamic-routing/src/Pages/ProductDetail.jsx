import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";

const ProductDetail = () => {
  const [singleProduct, setSingleProduct] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  const getSingleProduct = async (id) => {
    try {
      let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setSingleProduct(res.data);
    } catch (error) {
      console.log("error api", api);
    }
  };

  useEffect(() => {
    getSingleProduct(id);
  }, []);

  return (
    <div className="min-h-screen text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2 flex-wrap">
          <button
            onClick={() => navigate("/")}
            className="text-black text-2xl cursor-pointer"
          >
            Back
          </button>
          <span>/</span>
          <span className="capitalize">{singleProduct.category}</span>
          <span>/</span>
          <span className="text-gray-200 line-clamp-1">
            {singleProduct.title}
          </span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Image */}
          <div className="bg-white rounded-2xl p-8 flex items-center justify-center md:sticky md:top-6 h-fit">
            <img
              src={singleProduct.image}
              alt={singleProduct.title}
              className="h-96 w-full object-contain"
            />
          </div>

          {/* Right: Info */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-sm text-blue-300 capitalize mb-1">
                {singleProduct.category}
              </p>
              <h1 className="text-3xl font-bold leading-tight">
                {singleProduct.title}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1 bg-green-600 text-white font-semibold px-2 py-0.5 rounded">
                {singleProduct.rating?.rate} ★
              </span>
              <span className="text-yellow-400 tracking-wider">
                {"★".repeat(Math.round(singleProduct.rating?.rate || 0))}
                {"☆".repeat(5 - Math.round(singleProduct.rating?.rate || 0))}
              </span>
              <span className="text-gray-400">
                {singleProduct.rating?.count} ratings
              </span>
            </div>

            <hr className="border-gray-700" />

            {/* Price */}
            <div>
              <p className="text-4xl font-bold">${singleProduct.price}</p>
              <p className="text-xs text-gray-400 mt-1">
                Inclusive of all taxes
              </p>
            </div>

            {/* Delivery info */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs text-gray-300">
              <div className="bg-gray-800 rounded-xl p-3">
                <p className="text-xl mb-1">🚚</p>
                Free Delivery
              </div>
              <div className="bg-gray-800 rounded-xl p-3">
                <p className="text-xl mb-1">↩️</p>7 Days Return
              </div>
              <div className="bg-gray-800 rounded-xl p-3">
                <p className="text-xl mb-1">🔒</p>
                Secure Payment
              </div>
            </div>

            <hr className="border-gray-700" />

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold mb-2">About this item</h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                {singleProduct.description}
              </p>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="text-lg font-semibold mb-2">Product details</h2>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-700">
                    <td className="py-2 text-gray-400 w-1/3">Product ID</td>
                    <td className="py-2">#{singleProduct.id}</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-2 text-gray-400">Category</td>
                    <td className="py-2 capitalize">
                      {singleProduct.category}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="py-2 text-gray-400">Customer rating</td>
                    <td className="py-2">{singleProduct.rating?.rate} / 5</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-gray-400">Total reviews</td>
                    <td className="py-2">{singleProduct.rating?.count}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
