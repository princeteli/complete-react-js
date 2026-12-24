
import React from "react";
import { NavLink } from "react-router";
import { useAuth } from "../../hooks/authHook";

const RegisterPage = () => {
  const { register, errors, handleSubmit, handleRegister } = useAuth();

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-xl border border-zinc-800">

        <h1 className="text-2xl font-bold text-white mb-2">
          Create Account
        </h1>
        <p className="text-zinc-400 text-sm mb-8">
          Create your account to get started.
        </p>

        <form
          onSubmit={handleSubmit(handleRegister)}
          className="flex flex-col gap-5"
        >
          <div>
            <input
              {...register("name", {
                required: { value: true, message: "Please enter name" },
                minLength: { value: 3, message: "Minimum 3 letters" },
                maxLength: { value: 10, message: "Maximum 10 letters" },
              })}
              type="text"
              placeholder="Enter name"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white transition"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("email", {
                required: { value: true, message: "Please enter email" },
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter valid email",
                },
              })}
              type="email"
              placeholder="Enter email"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white transition"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("password", {
                required: { value: true, message: "Please enter password" },
                minLength: { value: 6, message: "Minimum length is 6" },
                maxLength: { value: 10, message: "Maximum length is 10" },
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
            Create Account
          </button>
        </form>

        <p className="text-center text-zinc-400 text-sm mt-6">
          Already have an account?{" "}
          <NavLink
            to="/"
            className="text-white font-semibold hover:underline"
          >
            Login
          </NavLink>
        </p>

      </div>
    </div>
  );
};

export default RegisterPage;
