import React, { useState } from 'react'
import {  Link, useNavigate } from 'react-router-dom';
import {registerUser} from '../service/authService'

export const RegisteresUser = () => {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  })
  const [message, setMessage] = useState("")
  const navigate =  useNavigate()
  //Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("")

    if (!validateFormData())
      return

    console.log("12",formData);
    
  try {
      await registerUser(formData); 
      setMessage("✅ Registered successfully!");
      setformData({ name: "", email: "", phone: "", password: "" });
      navigate('/')

    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }

  }

  //Validate form data
  const validateFormData = () => {
    const { name, email, phone, password } = formData
    if (!name) {
      setMessage("Name is required")
      return false;
    }
    if (!email) {
      setMessage("Please enter valid email")
      return false;
    }
    if (phone.length !== 10) {
      setMessage("Please enter valida phone number")
      return false;
    }
    if (!password) {
      setMessage("Please enter password")
      return false;
    }
    return true;

  }

  //Handel input chnage
  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value })
  }


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Register Card */}
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Register</h2>
        {message && (
          <p className="text-center text-sm mb-3 text-red-500">{message}</p>
        )}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name='name'
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name='email'
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="tel"
            name='phone'
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            name='password'
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
            Register
          </button>
        </form>
      </div>

      {/* Back to Login Link */}
      <div className="mt-4 text-gray-700 text-sm">
        <span>
          Already have an account?{" "}
          <Link
            to="/"
            className="text-blue-500 font-medium hover:underline hover:text-blue-600 transition"
          >
            Login here
          </Link>
        </span>
      </div>
    </div>
  );
}
