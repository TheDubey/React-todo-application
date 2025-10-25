import React, { useEffect, useState } from "react";
import { Await, Link } from "react-router-dom";
import { getUserListAPI, deletUser } from "../service/authService"
import toastService from "../service/toastService";

export const UserList = () => {
  const [users, setUser] = useState([])
  //Onload getUser list
  useEffect(() => {
    getUserList()
  }, [])

  const getUserList = async () => {
    try {
      const data = await getUserListAPI();
      setUser(data)
    }
    catch (err) {
      throw err
    }
  }

  //Delete USer
  const handleDeleteUser = async (id) => {
    try {
      await deletUser(id)
      getUserList();
      toastService.showSuccess("User deleted successfully!");
    }
    catch (err) {
      toastService.showError(err);
    }
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User List</h1>
        <Link
          to="/addUser"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          + Add User
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <Link
                    to={`/edit-user/${user.id}`}
                    className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                  >
                    Edit
                  </Link>
                  <button onClick={() => handleDeleteUser(user.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* No users */}
        {users.length === 0 && (
          <p className="text-center py-4 text-gray-500">No users found.</p>
        )}
      </div>
    </div>
  );
};
