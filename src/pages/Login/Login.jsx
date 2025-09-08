import React, { useState } from "react";
import { motion } from "framer-motion";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import Spinner from "../../components/Spinner/Spinner"; // ✅ Import Spinner
import { login } from "../../api/auth/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false); // ✅ Loading state
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // ✅ Start loading
    try {
      const data = await login({ username: email, password: password });
      navigate('/dashboard')
      console.log(data, "data");
      // handle success (redirect, etc.)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // ✅ Stop loading
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm sm:max-w-md  bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8"
      >
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-violet-100">
            <span className="text-violet-600 text-xl">✦</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center">
          Super Admin
        </h1>
        <p className="text-gray-500 text-center text-sm sm:text-base mt-2 mb-6 sm:mb-8">
          Enter your credentials below
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <Input
              id="email"
              type="text"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Forgot password */}
          {/* <div className="flex justify-end text-xs sm:text-sm">
            <span className="text-blue-600 cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div> */}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            disabled={loading} // ✅ disable while loading
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-medium text-sm sm:text-base cursor-pointer py-2 sm:py-3 flex items-center justify-center"
          >
            {loading ? (
              <>
                <Spinner size="sm" color="white" />
                <span className="ml-2">Loading...</span>
              </>
            ) : (
              "Sign In"
            )}

          </Button>
        </form>

        {/* Divider */}
        {/* <div className="flex items-center my-5 sm:my-6">
          <div className="flex-grow h-px bg-gray-200"></div>
          <span className="px-2 text-gray-400 text-xs sm:text-sm">or</span>
          <div className="flex-grow h-px bg-gray-200"></div>
        </div> */}

        {/* Sign up */}
        {/* <p className="text-center text-xs sm:text-sm text-gray-600">
          Don’t have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Sign Up
          </span>
        </p> */}
      </motion.div>
    </div>
  );
};

export default Login;
