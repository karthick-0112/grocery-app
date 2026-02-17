import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast'
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    name:"",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const { name,email, password, confirmpassword } = formData;
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // check user already exists
      const alreadyExists = await axios.get(
        `http://localhost:3000/user?email=${email}`
      );

      if (alreadyExists.data.length > 0) {
        toast.error("user already exits");
        console.log("user already exits");
        
        return;
      }

      // password match
      if (password !== confirmpassword) {
        toast.error("Password does not match");
        return;
      }

      // validation
      if (!email.includes("@") || password.trim().length < 8) {
        toast.error("Please enter valid details");
        return;
      }

      // submit
      const result = await axios.post(
        "http://localhost:3000/user",
        formData
      );

      if (result.status === 201) {
        toast.success("Signup successful");
        navigate("/login");
      }

      // reset form
      setFormData({
        email: "",
        password: "",
        confirmpassword: "",
      });
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-sm p-6 rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-semibold text-center text-green-600 mb-5">
          Sign Up
        </h2>
        <input
         type="text"
         name="name"
         value={name}
         placeholder="Enter your name"
         onChange={handleChange}
         className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />


        <input
          type="email"
          name="email"
          value={email}
          placeholder="Enter your email"
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          name="password"
          value={password}
          placeholder="Enter your password"
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <input
          type="password"
          name="confirmpassword"
          value={confirmpassword}
          placeholder="Confirm your password"
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-5 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Signup;
