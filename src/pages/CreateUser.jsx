import { AiOutlineUserAdd } from "react-icons/ai";
import { AiOutlineCloseCircle } from "react-icons/ai";

import { BiRefresh, BiTrash } from "react-icons/bi";
import { BiPencil } from "react-icons/bi";
import { BiPhone } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";
import { AiOutlineContacts } from "react-icons/ai";
import { MdOutlinePendingActions } from "react-icons/md";
import { FaUserTie } from "react-icons/fa";
import { AiOutlineUser } from "react-icons/ai";
import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FiBriefcase, FiLoader, FiX } from "react-icons/fi";
import { useApi } from "../context/UseApi";

export default function CreateUser() {
  const {
    getAll,
    loading,
    token,
    create,
    update,
    createLoading,
    updateLoading,
    error,
    remove,
  } = useApi();
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "employee",
    service_id: "",
  });

  const roles = ["admin", "employee"];

  const fetch = async () => {
    if (token) {
      const resp = await getAll("users");
      if (resp) setUsers(resp);
      const data = await getAll("services");
      if (data) setServices(data);
    }
  };
  useEffect(() => {
    fetch();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      role: "employee",
      service_id: "",
    });
    setEditingUser(null);
  };

  const openModal = (user = null) => {
    if (user) {
      setFormData(user);
      setEditingUser(user);
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newForm = new FormData();
      newForm.append("name", formData.name);
      newForm.append("email", formData.email);
      newForm.append("role", formData.role);
      newForm.append("service_id", formData.service_id);
      let resp;
      if (editingUser) {
        newForm.append("_method", "PUT");
        resp = await update("users", editingUser.id, newForm, token);
      } else {
        resp = await create("users", newForm, token);
      }

      if (resp) {
        closeModal();
        const data = await getAll("users");
        if (data) setUsers(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      const resp = await remove("users", id, token);
      if (resp) {
        const data = await getAll("users");
        if (data) setUsers(data);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <AiOutlineUser size={20} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Users Management</h1>
        </div>
        <p className="text-gray-600">
          Manage your users, roles, and permissions
        </p>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search input */}

        <div className="relative flex-1">
          <input
            className="appearance-none border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors rounded-2xl w-full py-2 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-purple-600 focus:border-purple-600 focus:shadow-outline"
            id="username"
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-2 inset-y-0 flex items-center">
            {" "}
            <FaSearch className=" text-gray-400" size={20} />
          </span>
          <div className="absolute right-2 inset-y-0 flex items-center">
            <FiX size={20} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fetch()}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            {loading ? <BiRefresh /> : <BiRefresh />}
          </button>
        </div>
        {/* Add user button */}
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          <AiOutlineUserAdd size={20} />
          Add User
        </button>
      </div>

      {loading ? (
        <FiLoader className="animate-spin w-8 h-8 text-gray-400 mx-auto my-20" />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <AiOutlineUser size={16} />
                      Doctor
                    </div>
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <FiBriefcase size={16} />
                      Service
                    </div>
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <AiOutlineContacts size={18} />
                      Contact
                    </div>
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex items-center gap-2">
                      <FaUserTie size={16} />
                      Role
                    </div>
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex justify-end gap-2 items-center">
                      <MdOutlinePendingActions size={16} />
                      Actions
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {user.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {" "}
                      <div className="font-medium text-gray-900 text-xs text-start">
                        {user?.service?.name}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <AiOutlineMail className="text-gray-400" />
                          {user.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <BiPhone className="text-gray-400" />
                          {user.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === "admin"
                            ? "bg-purple-100 text-purple-800"
                            : user.role === "employee"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openModal(user)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <BiPencil />
                        </button>
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <BiTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="flex flex-col justify-center items-center py-12">
              <AiOutlineUser className="text-gray-400 " />
              <p className="text-gray-500">No users found</p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-xl shadow-xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingUser ? "Edit User" : "Add New User"}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <AiOutlineCloseCircle />
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter full name"
                  />
                  {error && error.name && (
                    <p className="text-red-600">{error.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter email address"
                  />
                  {error && error.email && (
                    <p className="text-red-600">{error.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Select Service
                    </label>
                    <select
                      value={formData.service_id}
                      onChange={(e) =>
                        setFormData({ ...formData, service_id: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    {error && error.service_id && (
                      <p className="text-red-600">{error.service_id}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSubmit(e);
                  }}
                  className="flex-1 flex justify-center items-center  px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingUser ? (
                    updateLoading ? (
                      <FiLoader className="animate-spin text-gray-400 " />
                    ) : (
                      "Update User"
                    )
                  ) : createLoading ? (
                    <FiLoader className="animate-spin text-gray-400 " />
                  ) : (
                    "Create User"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
