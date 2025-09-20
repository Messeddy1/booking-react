import { TiDeleteOutline } from "react-icons/ti"; 
import { FiUsers } from "react-icons/fi";
import { AiOutlineAppstoreAdd } from "react-icons/ai";
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FiBriefcase, FiX } from "react-icons/fi";
import { MdOutlinePendingActions } from "react-icons/md";
import { BiPencil, BiTrash } from "react-icons/bi";

// Icons
const ServiceIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7h20L12 2zm0 3.5l6.5 3.25H5.5L12 5.5zM2 10v12h20V10H2zm2 2h16v8H4v-8z" />
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  </svg>
);

const DeleteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
  </svg>
);

const AddIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
  </svg>
);

export default function CreateService() {
  // List of all users available
  const allUsers = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
    { id: 3, name: "Bob Johnson" },
    { id: 4, name: "Alice Cooper" },
  ];

  const [services, setServices] = useState([
    {
      id: 1,
      name: "Web Design",
      description: "Design websites",
      users: [allUsers[0], allUsers[1]],
    },
    {
      id: 2,
      name: "SEO Optimization",
      description: "Improve SEO",
      users: [allUsers[2]],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    users: [],
  });

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData({ name: "", description: "", users: [] });
    setEditingService(null);
  };

  const openModal = (service = null) => {
    if (service) {
      setFormData(service);
      setEditingService(service);
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingService) {
      setServices(
        services.map((service) =>
          service.id === editingService.id
            ? { ...formData, id: editingService.id }
            : service
        )
      );
    } else {
      setServices([...services, { ...formData, id: Date.now() }]);
    }
    closeModal();
  };

  const deleteService = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      setServices(services.filter((service) => service.id !== id));
    }
  };

  // Add or remove a user from the formData.users array
  const toggleUser = (user) => {
    const exists = formData.users.find((u) => u.id === user.id);
    if (exists) {
      setFormData({
        ...formData,
        users: formData.users.filter((u) => u.id !== user.id),
      });
    } else {
      setFormData({ ...formData, users: [...formData.users, user] });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FiBriefcase size={20} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Services Management
          </h1>
        </div>
        <p className="text-gray-600">Manage your services and assigned users</p>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <input
            className="appearance-none border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors rounded-2xl w-full py-2 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-purple-600 focus:border-purple-600 focus:shadow-outline"
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-2 inset-y-0 flex items-center">
            <FaSearch className="text-gray-400" size={20} />
          </span>
          <div className="absolute right-2 inset-y-0 flex items-center">
            <FiX size={20} />
          </div>
        </div>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          <AiOutlineAppstoreAdd size={20} />
          Add Service
        </button>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto ">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr className="">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                  <div className="flex gap-2 items-center">
                    <FiBriefcase size={16} />
                    Service
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                  <div className="flex items-center gap-2">
                    <FiUsers size={16} />
                    Users
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                  <div className="flex  gap-2 items-center">
                    <MdOutlinePendingActions size={16} />
                    Actions
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredServices.map((service) => (
                <tr
                  key={service.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">{service.name}</td>
                  <td className="px-6 py-4">
                    {service.users.map((u) => u.name).join(", ")}
                  </td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openModal(service)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <BiPencil />
                      </button>
                      <button
                        onClick={() => deleteService(service.id)}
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
        {filteredServices.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No services found
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0  bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white z-50 rounded-xl shadow-xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingService ? "Edit Service" : "Add New Service"}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Service Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Users select */}
              <div className="border border-gray-200 rounded-lg p-2">
                <label className="block mb-1 font-semibold">Assign Users</label>
                <select
                  value=""
                  onChange={(e) => {
                    const user = allUsers.find(
                      (u) => u.id === parseInt(e.target.value)
                    );
                    if (user) toggleUser(user);
                  }}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select user to add</option>
                  {allUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>

                {/* Display selected users */}
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.users.map((u) => (
                    <span
                      key={u.id}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full flex items-center gap-1"
                    >
                      {u.name}
                      <button
                        onClick={() => toggleUser(u)}
                        className="text-red-500 font-bold"
                      >
                        <TiDeleteOutline />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingService ? "Update" : "Create"} Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
