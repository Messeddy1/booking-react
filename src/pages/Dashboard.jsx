import { BiPhone } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";
import { AiFillInfoCircle } from "react-icons/ai";
import React, { useState, useEffect, useRef } from "react";
import {
  FiUser, // User
  FiBriefcase, // Briefcase
  FiCalendar, // Calendar
  FiClock, // Clock
  FiMoreVertical, // MoreVertical
  FiEdit3, // Edit3
  FiTrash2, // Trash2
  FiX, // X
  FiSearch, // Search
  FiFilter, // Filter
  FiPlus, // Plus
  FiCheckCircle, // CheckCircle
  FiAlertCircle, // AlertCircle
  FiXCircle,
  FiLoader, // XCircle
} from "react-icons/fi";
import { useApi } from "../context/UseApi";
import { BiRefresh } from "react-icons/bi";

export default function Dashboard() {
  const [booking, setBooking] = useState([]);
  const {
    getAll,
    loading,
    remove,
    error,
    update,
    token,
    updateLoading,
    deleteLoading,
  } = useApi();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const dropdownRef = useRef(null);
  const fetchBookings = async () => {
    if (!token) window.location.href = "/login";
    const data = await getAll("appointement", token);
    if (data) {
      setBooking(data);
    }
  };
  useEffect(() => {
    fetchBookings();
  }, []);

  // Filter bookings based on search and status
  const filteredBookings = booking.filter((item) => {
    const matchesSearch =
      item?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.service?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.employee?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <FiCheckCircle className="w-4 h-4" />;
      case "pending":
        return <FiAlertCircle className="w-4 h-4" />;
      case "canceled":
        return <FiXCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "canceled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await remove("appointements", id, token);
      if (response) {
        const updatedData = await getAll("appointement", token);
        if (updatedData) setBooking(updatedData);
      }
    } catch (error) {
      console.error("Failed to delete status:", error);
    }
    setOpenDropdown(null);
  };

  const handlechnageStatus = async (id, newStatus) => {
    try {
      const formData = new FormData();
      formData.append("_method", "PUT");
      formData.append("status", newStatus);
      const response = await update("appointements", id, formData, token);
      if (response) {
        const updatedData = await getAll("appointement", token);
        if (updatedData) setBooking(updatedData);
      }
    } catch (error) {
      console.error("Failed to change status:", error);
    }
    setOpenDropdown(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <FiCalendar className="w-6 h-6 text-blue-600" />
                </div>
                Appointments
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your booked appointments
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        {error && error.message && (
          <div className="p-4 rounded-md bg-red-50 my-2 w-md">
            <p className="text-sm text-red-600">
              {error.message || "somthing goes wrong !"}
            </p>
          </div>
        )}
        {loading ? (
          <FiLoader className="animate-spin w-8 h-8 text-gray-400 mx-auto my-20" />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Total Appointments
                    </p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                      {booking.length}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <FiCalendar className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Confirmed
                    </p>
                    <p className="text-2xl font-bold text-emerald-600 mt-1">
                      {booking.filter((b) => b.status === "confirmed").length}
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-50 rounded-lg">
                    <FiCheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Canceled
                    </p>
                    <p className="text-2xl font-bold text-red-600 mt-1">
                      {booking.filter((b) => b.status === "canceled").length}
                    </p>
                  </div>
                  <div className="p-3 bg-red-50 rounded-lg">
                    <FiX className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-amber-600 mt-1">
                      {booking.filter((b) => b.status === "pending").length}
                    </p>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <FiAlertCircle className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-6 relative">
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <FiSearch className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search appointments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => fetchBookings()}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                    >
                      <BiRefresh />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiFilter className="w-4 h-4 text-gray-500" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    >
                      <option value="all">All Status</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="pending">Pending</option>
                      <option value="canceled">Canceled</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto ">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FiUser className="w-4 h-4" />
                          Customer
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <AiFillInfoCircle className="w-4 h-4" />
                          social
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FiBriefcase className="w-4 h-4" />
                          Service
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FiUser className="w-4 h-4" />
                          Doctor
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="w-4 h-4" />
                          Date
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <FiClock className="w-4 h-4" />
                          Time
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="px-6 py-12 text-center text-gray-500"
                        >
                          <div className="flex flex-col items-center">
                            <FiSearch className="w-12 h-12 text-gray-300 mb-3" />
                            <p className="text-lg font-medium">
                              No appointments found
                            </p>
                            <p className="text-sm">
                              Try adjusting your search or filter criteria
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-gray-50 transition-colors "
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-medium text-sm">
                                {item.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900 text-xs text-start">
                                  {item.name}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 flex flex-col gap-1">
                            <span className="text-gray-900 font-medium text-xs text-start flex items-center gap-x-1">
                              <AiOutlineMail /> {item.email}
                            </span>
                            <span className="text-gray-900 font-medium text-xs text-start flex items-center gap-x-1">
                              <BiPhone /> {item.phone}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-gray-900 font-medium text-xs text-start">
                              {item?.service?.name
                                ? item?.service?.name
                                : "undifined"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-gray-900 font-medium text-xs text-start">
                              {item?.employee?.name
                                ? item?.employee?.name
                                : "undifined"}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-start">
                            <span className="text-gray-600 text-xs font-bold text-start">
                              {item.appointement_date}
                            </span>
                          </td>
                          <td className="px-6 py-4 ">
                            <span className="text-gray-600 text-xs font-bold text-start">
                              {item.appointement_time}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-full border ${getStatusColor(
                                item.status
                              )}`}
                            >
                              {getStatusIcon(item.status)}
                              {item.status.charAt(0).toUpperCase() +
                                item.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="" ref={dropdownRef}>
                              <button
                                onClick={() =>
                                  setOpenDropdown(
                                    openDropdown === item.id ? null : item.id
                                  )
                                }
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                              >
                                <FiMoreVertical className="w-4 h-4" />
                              </button>

                              {openDropdown === item.id && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-50">
                                  <div className="py-2">
                                    <button
                                      disabled={updateLoading}
                                      onClick={() => {
                                        handlechnageStatus(
                                          item.id,
                                          "confirmed"
                                        );
                                      }}
                                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <FiEdit3 className="w-4 h-4" />
                                      {updateLoading
                                        ? "Confirmed..."
                                        : "Confirmed"}
                                    </button>

                                    <button
                                      disabled={updateLoading}
                                      onClick={() =>
                                        handlechnageStatus(item.id, "canceled")
                                      }
                                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <FiX className="w-4 h-4" />
                                      {updateLoading
                                        ? "canceled..."
                                        : "canceled"}
                                    </button>
                                    <hr className="my-1" />
                                    <button
                                      disabled={deleteLoading}
                                      onClick={() => {
                                        if (
                                          window.confirm(
                                            "Are you sure you want to delete this appointment?"
                                          )
                                        ) {
                                          handleDelete(item.id);
                                        }
                                      }}
                                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    >
                                      <FiTrash2 className="w-4 h-4" />
                                      {deleteLoading
                                        ? "Delete ..."
                                        : " Delete Appointment"}
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
