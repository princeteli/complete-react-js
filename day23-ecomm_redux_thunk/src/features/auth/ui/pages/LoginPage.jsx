
import React from "react";
import { NavLink } from "react-router";
import { useAuth } from "../../hooks/authHook";

const LoginPage = () => {
  const { register, errors, handleSubmit, handleLogin } = useAuth();

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-xl border border-zinc-800">

        <h1 className="text-2xl font-bold text-white mb-2">
          Welcome Back
        </h1>

        <p className="text-zinc-400 text-sm mb-8">
          Login to your account to continue.
        </p>

        <form
          onSubmit={handleSubmit(handleLogin)}
          className="flex flex-col gap-5"
        >
          <div>
            <input
              {...register("username", {
                required: {
                  value: true,
                  message: "Please enter username or email",
                },
                
              })}
              type="text"
              placeholder="Enter username or email"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white transition"
            />

            {errors.username && (
              <p className="text-red-400 text-sm mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("password", {
                required: {
                  value: true,
                  message: "Please enter password",
                },
                minLength: {
                  value: 6,
                  message: "Minimum length is 6",
                },
                maxLength: {
                  value: 10,
                  message: "Maximum length is 10",
                },
              })}
              type="password"
              placeholder="Enter password"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white transition"
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-zinc-200 transition cursor-pointer"
          >
            Log In
          </button>
        </form>

        <p className="text-center text-zinc-400 text-sm mt-6">
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className="text-white font-semibold hover:underline"
          >
            Register
          </NavLink>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
