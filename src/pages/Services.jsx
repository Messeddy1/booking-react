import { TiDeleteOutline } from "react-icons/ti";
import { FiLoader, FiUsers, FiBriefcase, FiX } from "react-icons/fi";
import { AiOutlineAppstoreAdd } from "react-icons/ai";
import { useEffect, useState } from "react";
import { FaDollarSign, FaSearch } from "react-icons/fa";
import { MdOutlinePendingActions } from "react-icons/md";
import { BiPencil, BiTrash } from "react-icons/bi";
import { useApi } from "../context/UseApi";

export default function CreateService() {
  const [services, setServices] = useState([]);
  const {
    getAll,
    loading,
    create,
    update,
    createLoading,
    updateLoading,
    token,
    remove,
  } = useApi();

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
  });

  useEffect(() => {
    const fetch = async () => {
      const data = await getAll("services", token);
      if (data) setServices(data);
    };
    if (token) fetch();
  }, [token]);

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData({ name: "", description: "", price: 0 });
    setImage(null);
    setEditingService(null);
  };

  const openModal = (service = null) => {
    if (service) {
      setFormData({
        name: service.name,
        description: service.description,
        price: service.price,
      });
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingService) {
      const updatedForm = new FormData();
      updatedForm.append("_method", "PUT");
      updatedForm.append("name", formData.name);
      updatedForm.append("description", formData.description);
      updatedForm.append("price", formData.price);
      if (image) {
        updatedForm.append("image", image);
      }

      try {
        await update("services", editingService.id, updatedForm, token);
        const data = await getAll("services", token);
        if (data) setServices(data);
      } catch (error) {
        console.error(error);
      }
    } else {
      const newForm = new FormData();
      newForm.append("name", formData.name);
      newForm.append("description", formData.description);
      newForm.append("price", formData.price);
      formData.users.forEach((user) => newForm.append("users[]", user.id));
      if (image) newForm.append("image", image);

      try {
        await create("services", newForm, token);
        const data = await getAll("services", token);
        if (data) setServices(data);
      } catch (error) {
        console.error(error);
      }
    }

    closeModal();
  };

  const deleteService = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        const resp = await remove("services", id, token);
        if (resp) {
          await getAll("services", token);
          alert(resp.message);
        }
      } catch (error) {
        console.error(error);
      }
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

      {/* Search + Add Button */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <input
            className="appearance-none border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors rounded-2xl w-full py-2 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-blue-600 focus:border-blue-600 focus:shadow-outline"
            type="text"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-2 inset-y-0 flex items-center">
            <FaSearch className="text-gray-400" size={20} />
          </span>
          {searchTerm && (
            <button
              className="absolute right-3 inset-y-0 flex items-center text-gray-500"
              onClick={() => setSearchTerm("")}
            >
              <FiX size={18} />
            </button>
          )}
        </div>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
        >
          <AiOutlineAppstoreAdd size={20} />
          Add Service
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <FiLoader className="animate-spin w-8 h-8 text-gray-400 mx-auto my-20" />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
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
                    <div className="flex items-center gap-2">
                      <FaDollarSign size={16} />
                      Price
                    </div>
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">
                    <div className="flex gap-2 items-center">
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
                    className="hover:bg-blue-50 transition-all duration-200"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-medium text-sm overflow-hidden">
                          {service.image ? (
                            <img
                              src={service.image}
                              alt={service.name}
                              className="w-full h-full object-cover rounded-full border"
                            />
                          ) : (
                            service.name?.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-xs text-start">
                            {service.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {service.users.map((u) => (
                        <span key={u.id} className="mr-2">
                          {u.name},
                        </span>
                      ))}
                    </td>
                    <td className="px-6 py-4">{service.price} MAD</td>
                    <td className="px-6 py-4 text-left">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openModal(service)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          <BiPencil />
                        </button>
                        <button
                          onClick={() => deleteService(service.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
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
      )}

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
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
              {/* Image */}
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
                {image && (
                  <img
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                    className="w-24 h-24 rounded-lg object-cover border mt-2"
                  />
                )}
              </div>

              {/* Price */}
              <input
                type="number"
                placeholder="Service Price"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Name */}
              <input
                type="text"
                placeholder="Service Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Description */}
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  disabled={createLoading || updateLoading}
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingService
                    ? updateLoading
                      ? "Updating..."
                      : "Update"
                    : createLoading
                    ? "Creating..."
                    : "Create"}{" "}
                  Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
