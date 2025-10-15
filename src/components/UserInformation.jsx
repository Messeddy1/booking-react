import React, { useState, useEffect } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMessageCircle,
  FiCalendar,
  FiClock,
  FiHeart,
} from "react-icons/fi";

export const UserInformation = ({
  userInfo,
  onUserInfoUpdate,
  bookingSummary, // البيانات اللي غادي نعرضوها للمستخدم
}) => {
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
       if (value.trim() !== "") {
         setErrors((prev) => ({ ...prev, [field]: false }));
       }
    const updatedUserInfo = {
      ...userInfo,
      [field]: value,
    };

    // نرسل للparent component
    onUserInfoUpdate(updatedUserInfo, updatedUserInfo);

    // نمسح الخطأ إيلا دخل قيمة صحيحة
    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const validateFields = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{8,15}$/;
    const newErrors = {};

    if (!userInfo.firstName?.trim()) newErrors.firstName = true;
    if (!userInfo.lastName?.trim()) newErrors.lastName = true;
    if (!userInfo.email?.trim() || !emailRegex.test(userInfo.email))
      newErrors.email = true;
    if (!userInfo.phone?.trim() || !phoneRegex.test(userInfo.phone))
      newErrors.phone = true;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (userInfo.firstName || userInfo.lastName || userInfo.email || userInfo.phone) {
      validateFields();
    }
    
  }, [userInfo]);

  // Helper function للحصول على أيقونة الخدمة

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">
        المعلومات الشخصية
      </h2>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* User Information Form */}
        <div className="lg:col-span-2">
          <div className="p-6 rounded-lg shadow-sm bg-white border-2 border-gray-100">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              أدخل معلوماتك الشخصية
            </h3>

            <div className="grid gap-6 md:grid-cols-2">
              {/* First Name */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FiUser className="mr-2 h-4 w-4 text-gray-500" />
                  الاسم الأول <span className="text-red-600 px-2"> *</span>
                </label>
                <input
                  type="text"
                  placeholder="أدخل اسمك الأول"
                  required
                  value={userInfo.firstName || ""}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.firstName
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">الاسم الأول مطلوب</p>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FiUser className="mr-2 h-4 w-4 text-gray-500" />
                  الاسم الأخير <span className="text-red-600 px-2"> *</span>
                </label>
                <input
                  type="text"
                  placeholder="أدخل اسمك الأخير"
                  value={userInfo.lastName || ""}
                  required
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.lastName
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">الاسم الأخير مطلوب</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FiMail className="mr-2 h-4 w-4 text-gray-500" />
                  البريد الإلكتروني{" "}
                  <span className="text-red-600 px-2"> *</span>
                </label>
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  value={userInfo.email || ""}
                  required
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.email
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs">
                    بريد إلكتروني صحيح مطلوب
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FiPhone className="mr-2 h-4 w-4 text-gray-500" />
                  رقم الهاتف <span className="text-red-600 px-2"> *</span>
                </label>
                <input
                  type="tel"
                  placeholder="أدخل رقم هاتفك"
                  value={userInfo.phone || ""}
                  required
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.phone
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs">
                    رقم هاتف صحيح مطلوب (8-15 رقم)
                  </p>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2 md:col-span-2">
                <label className="flex items-center text-sm font-medium text-gray-700">
                  <FiMessageCircle className="mr-2 h-4 w-4 text-gray-500" />
                  ملاحظات إضافية (اختيارية)
                </label>
                <textarea
                  placeholder="أي معلومات إضافية أو طلبات خاصة..."
                  value={userInfo.notes || ""}
                  onChange={(e) => handleInputChange("notes", e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-lg p-3 min-h-[100px] transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-blue-50 border border-blue-200 p-4">
              <p className="text-sm text-blue-800">
                <strong>ملاحظة:</strong> معلوماتك آمنة وستستخدم فقط لجدولة
                المواعيد والتواصل.
              </p>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <div className="p-6 rounded-lg shadow-sm bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100">
              <h3 className="mb-4 text-lg font-semibold text-gray-800 flex items-center">
                📋 ملخص الحجز
              </h3>

              <div className="space-y-4">
                {/* Service */}
                {bookingSummary?.service && (
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">
                      الخدمة المختارة
                    </h2>
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FiHeart className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {bookingSummary.service.name}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          السعر: {bookingSummary.service.price} MAD
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Doctor */}
                {bookingSummary?.doctor && (
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">
                      الطبيب المختار
                    </h2>
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <FiUser className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {bookingSummary.doctor.name}
                        </h4>
                        
                      </div>
                    </div>
                  </div>
                )}

                {/* DateTime */}
                {bookingSummary?.dateTime && (
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <FiCalendar className="h-5 w-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          التاريخ والوقت
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          {bookingSummary.dateTime.date} في{" "}
                          {bookingSummary.dateTime.time}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* User Info Preview */}
                {(userInfo.firstName || userInfo.lastName) && (
                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <FiUser className="h-5 w-5 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {userInfo.firstName} {userInfo.lastName}
                        </h4>
                        {userInfo.email && (
                          <p className="text-sm text-gray-500 mt-1">
                            {userInfo.email}
                          </p>
                        )}
                        {userInfo.phone && (
                          <p className="text-sm text-gray-500">
                            {userInfo.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Message */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center text-green-800">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-sm font-medium">
                    اكمل معلوماتك واضغط "تأكيد الحجز"
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
