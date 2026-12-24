import React from "react";
import { useAuth } from "../hooks/authHook";

const RegisterPage = () => {
  let { navigate, handleSubmit, register, handleRegister, errors } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] px-4">
      <div className="w-full max-w-sm bg-[#1a1a1a] p-8 rounded-xl border border-gray-800">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Create Account
        </h1>

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
          <input
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-[#252525] text-white placeholder-gray-500 border border-gray-700 outline-none focus:border-blue-500"
          />
          {errors.name && <p className="text-red-400">plss enter name...</p>}

          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email",
              },
            })}
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-[#252525] text-white placeholder-gray-500 border border-gray-700 outline-none focus:border-blue-500"
          />
          {errors.email && <p className="text-red-400">plss enter email...</p>}

          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-[#252525] text-white placeholder-gray-500 border border-gray-700 outline-none focus:border-blue-500"
          />
          {errors.password && (
            <p className="text-red-400">plss enter password...</p>
          )}
          <button
            type="submit"
            className="w-full p-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?
          <a
            onClick={() => navigate("/")}
            className="cursor-pointer  text-blue-500 ml-1 hover:underline"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
