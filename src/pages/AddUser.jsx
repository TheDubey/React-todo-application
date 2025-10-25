import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../service/authService"
import { addUser, updateUser } from "../service/authService"
import toastService from "../service/toastService";

export const AddUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const { id } = useParams();
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm())
      return

    //For update
    if (id) {
      await updateUser(formData, id)
      setMessage("user update succesfully")
      toastService.showSuccess("user update succesfully")
      navigate("/userlist")
    }
    //for add user
    else {
      await addUser(formData)
      setMessage("user Addes succesfully")
      toastService.showSuccess("user added succesfully")
      navigate("/userlist")
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUserById(id);
        setFormData(userData);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser(); // ✅ call the async function
  }, [id]);

  //Validate Form

  const validateForm = () => {
    const { name, email, phone } = formData
    if (!name) {
      setMessage("Please enter name")
       toastService.showError("Please enter name")
      return false
    }
    if (!email) {
      setMessage("Please enter email")
       toastService.showError("Please enter email")
      return false
    }
    if (!phone) {
      setMessage("Please enter phone")
       toastService.showError("Please enter phone")
      return false
    }
    return true
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          {id ? 'update user' : 'Add New User'}
        </h2>
        {message && (
          <p className="text-center text-sm mb-3 text-red-500">{message}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition font-medium"
          >
            {id ? 'Update User' : 'Add User'}
          </button>
        </form>
      </div>
    </div>
  );
};
