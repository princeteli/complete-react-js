import React from "react";
import { useAuth } from "../hooks/authHook";

const LoginPage = () => {
  let { navigate, handleSubmit, register, errors,handleLogin } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] px-4">
      <div className="w-full max-w-sm bg-[#1a1a1a] p-8 rounded-xl border border-gray-800">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Login
        </h1>

        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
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
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Don't have an account?
          <a
            onClick={() => navigate("/register")}
            className="cursor-pointer text-blue-500 ml-1 hover:underline"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
