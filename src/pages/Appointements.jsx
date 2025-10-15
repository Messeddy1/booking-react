import React, { useState } from "react";
import { ServiceSelection } from "../components/ServiceSelection";
import { DoctorSelection } from "../components/DoctorSelection";
import { DateTimeSelection } from "../components/DateTimeSelection";
import { UserInformation } from "../components/UserInformation";
import { StepIndicator } from "../components/StepIndicator";
import { useApi } from "../context/UseApi";

export default function Appointements() {
  const [currentStep, setCurrentStep] = useState(1);
  const { create, createLoading, error } = useApi();

  // State واحد فقط للdata اللي غادي نرسلوها للback-end
  const [bookingData, setBookingData] = useState({
    service_id: "",
    doctor_id: "",
    dateTime: {
      date: "",
      time: "",
    },
    userInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  });

  // State للبيانات اللي غادي نعرضوها للuser (أسماء، تفاصيل...)
  const [displayData, setDisplayData] = useState({
    service: null,
    doctor: null,
    dateTime: null,
    userInfo: null,
  });

  // Function موحدة لupdate البيانات
  const updateBookingData = (field, value, displayValue = null) => {
    // Update data للback-end
    setBookingData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Update display data للuser
    if (displayValue) {
      // The UI (UserInformation) expects keys like `service`, `doctor`, `dateTime`, `userInfo`
      // but the bookingData uses `service_id` and `doctor_id` for backend IDs.
      // Map incoming fields to the display keys so the summary shows correctly.
      const displayKey =
        field === "service_id"
          ? "service"
          : field === "doctor_id"
          ? "doctor"
          : field;

      setDisplayData((prev) => ({
        ...prev,
        [displayKey]: displayValue,
      }));
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // modal to show all info for booking confirmation
      const modalContent = `
        <h2>تأكيد الحجز</h2>
        <p><strong>الخدمة:</strong> ${displayData.service.name}</p>
        <p><strong>السعر:</strong> ${displayData.service.price}</p>
        <p><strong>الطبيب:</strong> ${displayData.doctor.name}</p>
        <p><strong>التاريخ والوقت:</strong> ${displayData.dateTime.date} ${displayData.dateTime.time}</p>
        <p><strong>معلومات المستخدم:</strong></p>
        <ul>
          <li>الاسم: ${displayData.userInfo.firstName} ${displayData.userInfo.lastName}</li>
          <li>البريد الإلكتروني: ${displayData.userInfo.email}</li>
          <li>رقم الهاتف: ${displayData.userInfo.phone}</li>
        </ul>
      `;
      const confirmed = window.confirm(modalContent.replace(/<[^>]+>/g, ""));
      if (confirmed) {
        handleSubmitBooking();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Function للتحقق من إمكانية المتابعة
  const canProceed = () => {
    const isValidEmail = (email) => {
      // regex بسيط للتحقق من صحة الإيميل
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const isValidPhone = (phone) => {
      // regex للتأكد من أرقام فقط، وطول الرقم بين 6 و15
      return /^\d{6,15}$/.test(phone);
    };

    switch (currentStep) {
      case 1:
        return bookingData.service_id !== "";
      case 2:
        return bookingData.doctor_id !== "";
      case 3:
        return (
          bookingData.dateTime.date !== "" && bookingData.dateTime.time !== ""
        );
      case 4:
        const { email, phone, firstName, lastName } = bookingData.userInfo;
        return (
          firstName.trim() !== "" &&
          lastName.trim() !== "" &&
          isValidEmail(email) &&
          isValidPhone(phone)
        );
      default:
        return false;
    }
  };

  // Function لإرسال البيانات للback-end
  const handleSubmitBooking = async () => {
    try {
      console.log("Submitting booking:", bookingData);
      const Fordata = new FormData();
      Fordata.append("employee_id", bookingData.doctor_id);
      Fordata.append("service_id", bookingData.service_id);
      Fordata.append("appointement_date", bookingData.dateTime.date);
      Fordata.append("appointement_time", bookingData.dateTime.time);
      Fordata.append(
        "name",
        `${bookingData.userInfo.firstName} ${bookingData.userInfo.lastName}`
      );
      Fordata.append("email", bookingData.userInfo.email);
      Fordata.append("phone", bookingData.userInfo.phone);
      Fordata.append("status", "pending");
      const response = await create("appointements", Fordata);
      if (response) {
        alert(response?.message || "تم الحجز بنجاح!");
        // Reset all data and go back to step 1
        setBookingData({
          service_id: "",
          doctor_id: "",
          dateTime: { date: "", time: "" },
          userInfo: { firstName: "", lastName: "", email: "", phone: "" },
        });
        setDisplayData({
          service: null,
          doctor: null,
          dateTime: { date: "", time: "" },
          userInfo: { firstName: "", lastName: "", email: "", phone: "" },
        });
        setCurrentStep(1);
        return;
      }
      if (error) {
        alert("حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى.",error.message);
        return;
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى.",error.message);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ServiceSelection
            selectedService={bookingData.service_id}
            onServiceSelect={(serviceId, serviceDetails) => {
              updateBookingData("service_id", serviceId, serviceDetails);
            }}
          />
        );
      case 2:
        return (
          <DoctorSelection
            selectedService={bookingData.service_id}
            selectedDoctor={bookingData.doctor_id}
            onDoctorSelect={(doctorId, doctorDetails) => {
              updateBookingData("doctor_id", doctorId, doctorDetails);
            }}
          />
        );
      case 3:
        return (
          <DateTimeSelection
            selectedDoctor={bookingData.doctor_id}
            selectedDateTime={bookingData.dateTime}
            onDateTimeSelect={(dateTimeData, displayDateTime) => {
              updateBookingData("dateTime", dateTimeData, displayDateTime);
            }}
          />
        );
      case 4:
        return (
          <UserInformation
            userInfo={bookingData.userInfo}
            onUserInfoUpdate={(userInfo) => {
              updateBookingData("userInfo", userInfo, userInfo);
            }}
            // عرض ملخص الحجز
            bookingSummary={displayData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">احجز موعدك</h1>
          <p className="text-gray-500">حجز سهل وسريع لجميع احتياجاتك الطبية</p>
        </div>

        <StepIndicator currentStep={currentStep} />

        <div className="mt-8 rounded-lg bg-white shadow-sm">
          <div className="p-8">
            {renderStepContent()}

            <div className="mt-8 flex justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className="min-w-[120px] h-10 px-4 py-2 rounded-md border border-gray-200 bg-gray-200 text-black hover:bg-blue-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                السابق
              </button>

              <button
                onClick={nextStep}
                disabled={!canProceed() || createLoading}
                className="min-w-[120px] h-10 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {currentStep === 4
                  ? createLoading
                    ? "جاري الحجز..."
                    : "تأكيد الحجز"
                  : "التالي"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
