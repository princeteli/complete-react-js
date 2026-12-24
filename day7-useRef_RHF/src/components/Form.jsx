import React, { useRef } from "react";

const Form = () => {

  console.log("form re rendering......")


  const formRef = useRef({});
  console.log(formRef);


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formRef)
   
  };

  return (
    <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          ref={(e) => (formRef.current.productName = e)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          type="text"
          placeholder="Product Name..."
          required
        />
        <input
          ref={(e) => (formRef.current.productPrice = e)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          type="number"
          placeholder="Product Price..."
          min="0"
          step="0.01"
          required
        />
        <span className="text-sm font-medium text-gray-700">
          Select The Category :
        </span>
        <select
          ref={(e) => (formRef.current.category = e)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        >
          <option value="" disabled>
            Select a category
          </option>
          <option value="men">Men's</option>
          <option value="women">Women's</option>
          <option value="kids">Kids</option>
        </select>
        <input
          ref={(e) => (formRef.current.image = e)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Product Image..."
          required
        />
        <button
          className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          type="submit"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default Form;
