import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {callLoginUser} from "../service/authService"
import toastService from "../service/toastService";

export const LoginUser = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  //Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValidate())
      return

    try {
      await callLoginUser(formData)
      setMessage("Login succesfully")
      setFormData({ email: "", password: "" })
      navigate('/userlist')
      toastService.showSuccess("User login succesfully")
    }
    catch (err) {
      setMessage(`❌ ${err.message}`);
       toastService.showError(err.message)
    }
    console.log("data",formData);
    
  }

  //Validate form data
  const formValidate = () => {
    const { email, password } = formData
    if (!email) {
      setMessage("Please enter email")
      toastService.showError("Please enter email")
      return false;
    }
    if (!password) {
      setMessage("Please enter password")
      toastService.showError("Please enter password")
      return false;
    }
    return true;
  }

  //Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Login Card */}
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        {message && (
          <p className="text-center text-sm mb-3 text-red-500">{message}</p>
        )}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="email"
            placeholder="Username"
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-3 py-2 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
            Login
          </button>
        </form>
      </div>

      {/* Signup Link */}
      <div className="mt-4 text-gray-700 text-sm">
        <span>
          New user?{" "}
          <Link
            to="/register"
            className="text-blue-500 font-medium hover:underline hover:text-blue-600 transition"
          >
            Click here
          </Link>
        </span>
      </div>
    </div>
  );
};
