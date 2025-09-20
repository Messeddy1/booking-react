import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEdit,
  FaSave,
  FaTimes,
  FaUserShield,
} from "react-icons/fa";

export default function Profile() {
  // User state
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    role: "Administrator",
  });

  // Edit modes
  const [editUserInfo, setEditUserInfo] = useState(false);
  const [editPassword, setEditPassword] = useState(false);

  // Form state for user info
  const [userFormData, setUserFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });

  // Form state for password
  const [passwordFormData, setPasswordFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Handle input changes for user info
  const handleUserInfoChange = (field, value) => {
    setUserFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle input changes for password
  const handlePasswordChange = (field, value) => {
    setPasswordFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Save user info changes
  const saveUserInfo = () => {
    if (
      !userFormData.name.trim() ||
      !userFormData.email.trim() ||
      !userFormData.phone.trim()
    ) {
      alert("All fields must be filled!");
      return;
    }
    setUser({ ...user, ...userFormData });
    alert("User information updated successfully!");
    setEditUserInfo(false);
  };

  // Cancel user info edit
  const cancelUserInfo = () => {
    setUserFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    setEditUserInfo(false);
  };

  // Save password changes
  const savePassword = () => {
    if (passwordFormData.newPassword !== passwordFormData.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    if (passwordFormData.newPassword.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }
    alert("Password updated successfully!");
    setPasswordFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setEditPassword(false);
  };

  // Cancel password edit
  const cancelPassword = () => {
    setPasswordFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setEditPassword(false);
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Profile Photo, Name, and Role */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-md">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                {user.name}
              </h1>
              <div className="flex items-center gap-2 text-gray-600 bg-blue-50 px-4 py-2 rounded-full">
                <FaUserShield size={18} className="text-blue-600" />
                <span className="font-semibold text-lg">{user.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two Side Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - User Information Form */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <FaUser className="text-blue-600" />
              User Information
            </h2>

            {!editUserInfo ? (
              <div className="space-y-4">
                <div className="p-4 border-2 border-gray-200 rounded-xl">
                  <p className="text-gray-700 font-semibold">Full Name:</p>
                  <p className="text-gray-900">{user.name}</p>
                </div>
                <div className="p-4 border-2 border-gray-200 rounded-xl">
                  <p className="text-gray-700 font-semibold">Email:</p>
                  <p className="text-gray-900">{user.email}</p>
                </div>
                <div className="p-4 border-2 border-gray-200 rounded-xl">
                  <p className="text-gray-700 font-semibold">Phone:</p>
                  <p className="text-gray-900">{user.phone}</p>
                </div>
                <button
                  onClick={() => setEditUserInfo(true)}
                  className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                >
                  <FaEdit className="inline-block mr-2" />
                  Edit Information
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Update Name
                  </label>
                  <input
                    type="text"
                    value={userFormData.name}
                    onChange={(e) =>
                      handleUserInfoChange("name", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Update Email
                  </label>
                  <input
                    type="email"
                    value={userFormData.email}
                    onChange={(e) =>
                      handleUserInfoChange("email", e.target.value)
                  }
                  className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl"
                  placeholder="Enter email"
                />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Update Phone
                  </label>
                  <input
                    type="tel"
                    value={userFormData.phone}
                    onChange={(e) =>
                      handleUserInfoChange("phone", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={saveUserInfo}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 font-medium"
                  >
                    <FaSave size={14} />
                    Save
                  </button>
                  <button
                    onClick={cancelUserInfo}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-xl hover:bg-gray-700 font-medium"
                  >
                    <FaTimes size={14} />
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - Change Password Form */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <FaLock className="text-red-600" />
              Change Password
            </h2>

            {!editPassword ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaLock size={24} className="text-red-600" />
                </div>
                <p className="text-gray-600 mb-4">
                  Click below to change your password
                </p>
                <button
                  onClick={() => setEditPassword(true)}
                  className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium"
                >
                  Change Password
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordFormData.currentPassword}
                    onChange={(e) =>
                      handleInputChange("currentPassword", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-200"
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordFormData.newPassword}
                    onChange={(e) =>
                      handleInputChange("newPassword", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-200"
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordFormData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-red-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all duration-200"
                    placeholder="Confirm new password"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => savePassword()}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium flex-1"
                  >
                    <FaSave size={16} />
                    Update Password
                  </button>
                  <button
                    onClick={() => cancelPassword()}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors font-medium flex-1"
                  >
                    <FaTimes size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
