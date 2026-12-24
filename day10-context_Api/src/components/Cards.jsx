import React from "react";
import { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Cards = () => {
  const {card}=useContext(MyShop)
  const total = card.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-400 p-4">
      {card.length === 0 ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <h2 className="text-2xl font-semibold text-white">
            Your cards is empty
          </h2>
        </div>
      ) : (
        <>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {card.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl"
              >
                {/* Image */}
                <div className="flex h-56 items-center justify-center bg-gray-50 p-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-xs capitalize text-gray-600">
                    {item.category}
                  </span>

                  <h3 className="line-clamp-2 text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="line-clamp-3 text-sm text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-gray-900">
                      ${item.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Total */}
          <div className="mx-auto mt-8 flex max-w-6xl items-center justify-between rounded-xl bg-white p-5 shadow-md">
            <span className="text-lg font-semibold text-gray-700">
              Total Price
            </span>
            <span className="text-2xl font-bold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default Cards;