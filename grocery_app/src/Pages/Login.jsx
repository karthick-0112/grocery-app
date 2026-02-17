import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.get(
        `http://localhost:3000/user?email=${email}&password=${password}`
      );

      if (result.data[0]) {
        const loggedUser = result.data[0];

        // ✅ STORE USER PROPERLY
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: loggedUser.name,
            email: loggedUser.email
          })
        );
        

        toast.success("Login successful");
        navigate("/");
      } else {
        toast.error("Invalid details");
      }

      setFormData({ email: "", password: "" });

    } catch (error) {
      toast.error("Server unreachable");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-200">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-sm p-6 rounded-lg shadow-md">

        <h2 className="text-2xl font-semibold text-center text-green-600 mb-5">
          Login
        </h2>

        <input
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4"
        />

        <input
          type="password"
          name="password"
          value={password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-5"
        />

        <button className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
          Login
        </button>

      </form>
    </div>
  );
};

export default Login;
