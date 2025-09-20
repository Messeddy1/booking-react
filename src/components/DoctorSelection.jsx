import React from "react";
import { FiStar, FiAward, FiMapPin } from "react-icons/fi";
import doctorCardiologyImage from "/src/assets/doctor-cardiology-1.jpg";

const getDoctorsByService = (serviceId) => {
  const doctorsMap = {
    cardiology: [
      {
        id: "card-1",
        name: "Dr. Sarah Johnson",
        specialty: "Cardiologist",
        image: doctorCardiologyImage,
        rating: 4.9,
        reviews: 127,
        experience: "15 years",
        location: "Medical Center A",
        languages: ["English", "Spanish"],
        education: "Harvard Medical School",
      },
      {
        id: "card-2",
        name: "Dr. Michael Chen",
        specialty: "Interventional Cardiologist",
        image: doctorCardiologyImage,
        rating: 4.8,
        reviews: 98,
        experience: "12 years",
        location: "Heart Institute",
        languages: ["English", "Mandarin"],
        education: "Johns Hopkins University",
      },
    ],
    neurology: [
      {
        id: "neuro-1",
        name: "Dr. Emily Rodriguez",
        specialty: "Neurologist",
        image: doctorCardiologyImage,
        rating: 4.9,
        reviews: 154,
        experience: "18 years",
        location: "Neurology Center",
        languages: ["English", "Spanish"],
        education: "Mayo Clinic",
      },
      {
        id: "neuro-2",
        name: "Dr. James Wilson",
        specialty: "Neurosurgeon",
        image: doctorCardiologyImage,
        rating: 4.7,
        reviews: 89,
        experience: "20 years",
        location: "Brain & Spine Institute",
        languages: ["English"],
        education: "Stanford Medical School",
      },
    ],
    ophthalmology: [
      {
        id: "opht-1",
        name: "Dr. Lisa Thompson",
        specialty: "Ophthalmologist",
        image: doctorCardiologyImage,
        rating: 4.8,
        reviews: 143,
        experience: "14 years",
        location: "Eye Care Center",
        languages: ["English", "French"],
        education: "Columbia University",
      },
      {
        id: "opht-2",
        name: "Dr. David Kim",
        specialty: "Retinal Specialist",
        image: doctorCardiologyImage,
        rating: 4.9,
        reviews: 112,
        experience: "16 years",
        location: "Retina Institute",
        languages: ["English", "Korean"],
        education: "UCLA Medical School",
      },
    ],
    general: [
      {
        id: "gen-1",
        name: "Dr. Maria Garcia",
        specialty: "Family Medicine",
        image: doctorCardiologyImage,
        rating: 4.8,
        reviews: 201,
        experience: "22 years",
        location: "Family Health Center",
        languages: ["English", "Spanish"],
        education: "University of Miami",
      },
      {
        id: "gen-2",
        name: "Dr. Robert Lee",
        specialty: "Internal Medicine",
        image: doctorCardiologyImage,
        rating: 4.7,
        reviews: 176,
        experience: "19 years",
        location: "Internal Medicine Clinic",
        languages: ["English"],
        education: "Duke University",
      },
    ],
  };
  return doctorsMap[serviceId] || [];
};

// Helper function للحصول على اسم الخدمة
const getServiceName = (serviceId) => {
  const serviceNames = {
    cardiology: "أمراض القلب",
    neurology: "الأعصاب",
    ophthalmology: "العيون",
    general: "الطب العام",
  };
  return serviceNames[serviceId] || serviceId;
};

export const DoctorSelection = ({
  selectedService,
  selectedDoctor,
  onDoctorSelect,
}) => {
  if (!selectedService) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">👨‍⚕️</div>
        <p className="text-gray-500">
          يرجى اختيار الخدمة أولاً لعرض الأطباء المتاحين
        </p>
      </div>
    );
  }

  const doctors = getDoctorsByService(selectedService);

  const handleClick = (doctor) => {
    // البيانات للback-end
    const doctorId = doctor.id;

    // البيانات للعرض
    const doctorDetails = {
      id: doctor.id,
      name: doctor.name,
      specialty: doctor.specialty,
      rating: doctor.rating,
      reviews: doctor.reviews,
      experience: doctor.experience,
      location: doctor.location,
      languages: doctor.languages,
      education: doctor.education,
    };

    onDoctorSelect(doctorId, doctorDetails);
  };

  if (doctors.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🚫</div>
        <p className="text-gray-500">لا توجد أطباء متاحون لهذه الخدمة حالياً</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-2 text-2xl font-semibold text-gray-900">اختر طبيبك</h2>
      <p className="mb-6 text-gray-500">
        اختر أخصائي {getServiceName(selectedService)}
      </p>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {doctors.map((doctor) => {
          const isSelected = selectedDoctor === doctor.id;

          return (
            <div
              key={doctor.id}
              onClick={() => handleClick(doctor)}
              className={`cursor-pointer border-2 p-6 rounded-lg transition-all duration-300 hover:shadow-md ${
                isSelected
                  ? "border-blue-600 bg-blue-50 shadow-lg ring-2 ring-blue-200"
                  : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-start space-x-4">
                {/* Doctor Image */}
                <div className="flex-shrink-0">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className={`h-20 w-20 rounded-full object-cover border-4 transition-all ${
                      isSelected ? "border-blue-400" : "border-gray-200"
                    }`}
                  />
                </div>

                {/* Doctor Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3
                        className={`text-xl font-semibold transition-colors ${
                          isSelected ? "text-blue-900" : "text-gray-900"
                        }`}
                      >
                        {doctor.name}
                      </h3>
                      <p className="text-blue-600 font-medium mb-2">
                        {doctor.specialty}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="flex-shrink-0 ml-4">
                        <div className="bg-blue-600 text-white p-2 rounded-full">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Rating & Reviews */}
                  <div className="flex items-center space-x-1 mb-3">
                    <FiStar className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="text-sm font-semibold text-gray-900">
                      {doctor.rating}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({doctor.reviews} تقييم)
                    </span>
                  </div>

                  {/* Experience & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <FiAward className="h-4 w-4 mr-2 text-green-500" />
                      <span>{doctor.experience} خبرة</span>
                    </div>
                    <div className="flex items-center">
                      <FiMapPin className="h-4 w-4 mr-2 text-red-500" />
                      <span className="truncate">{doctor.location}</span>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {doctor.languages.map((lang, index) => (
                        <span
                          key={index}
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            isSelected
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">التعليم:</span>{" "}
                    {doctor.education}
                  </div>
                </div>
              </div>

              {/* Selection Badge */}
              {isSelected && (
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="flex justify-center">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      تم اختيار الطبيب
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selection Confirmation */}
      {selectedDoctor && (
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
            <span className="font-medium">
              تم اختيار {doctors.find((d) => d.id === selectedDoctor)?.name}.
              يمكنك المتابعة للخطوة التالية.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
