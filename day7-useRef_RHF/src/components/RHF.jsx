import React from "react";
import { useForm } from "react-hook-form";

const RHF = () => {
    console.log("RHF re-rendering...")

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

const handleForm = (data)=>{
    console.log(data)
    reset()
}

  return (
    <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-lg">
      <h1>REACT HOOK FORM </h1>
      <form onSubmit={handleSubmit(handleForm)} className="flex flex-col gap-4">
        <input
        {...register("productName")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          type="text"
          placeholder="Product Name..."
        />
        <input
        {...register("price")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          type="number"
          placeholder="Product Price..."
          min="0"
          step="0.01"
        />
        <input
        {...register("category")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Product Category..."
        />
        <input
        {...register("image")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Product Image..."
        />
        <button className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default RHF;
