import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";

const CartScreen = () => {
  const { cartItems } = useContext(MyStore);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold">My Cart</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-24 object-contain"
                />

                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="mt-2 text-gray-600">${item.price}</p>
                </div>
                <div>
                  <span className="text-2xl">{item.quantity}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">Order Summary</h2>

          <p className="text-gray-600">Total Items: {cartItems.length}</p>

          <p className="mt-3 text-lg font-bold">
            Total: $
            {cartItems
              .reduce((total, item) => total + item.price, 0)
              .toFixed(2)}
          </p>

          <button className="mt-5 w-full rounded-lg bg-black py-3 text-white hover:bg-gray-800">
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
};

export default CartScreen;
