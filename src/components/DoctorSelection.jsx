import React, { useEffect, useState } from "react";
import { FiStar, FiAward, FiMapPin } from "react-icons/fi";
import { useApi } from "../context/UseApi";

export const DoctorSelection = ({
  selectedService,
  selectedDoctor,
  onDoctorSelect,
}) => {
  const [doctors, setDoctors] = useState([]);
  const { getDoctors, loading, error } = useApi();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorsData = await getDoctors("employeer", selectedService);
        if (doctorsData) {
          setDoctors(doctorsData);
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchData();
  }, [selectedService]);

  // const filteredDoctors = doctors.map()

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

  const handleClick = (doctor) => {
    // البيانات للback-end
    const doctorId = doctor.id;

    // البيانات للعرض
    const doctorDetails = {
      name: doctor.name,
    };

    onDoctorSelect(doctorId, doctorDetails);
  };
  return (
    <div>
      {doctors?.length !== 0 ? (
        <>
          {" "}
          <h2 className="mb-2 text-2xl font-semibold text-gray-900">
            اختر طبيبك
          </h2>
          <p className="mb-6 text-gray-500">
            يمكنك اختيار الطبيب المناسب لك بناءً على تخصصه وخبرته
          </p>{" "}
        </>
      ) : (
        <></>
      )}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border-2 border-gray-200 p-6 rounded-md animate-pulse"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-gray-300 h-12 w-12 rounded-lg"></div>
                <div className="flex-1 space-y-3">
                  <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
                  <div className="bg-gray-200 h-3 w-full rounded"></div>
                  <div className="bg-gray-200 h-3 w-1/2 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : doctors?.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🚫</div>
          <p className="text-gray-500">
            لا توجد أطباء متاحون لهذه الخدمة حالياً
          </p>
        </div>
      ) : (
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
                      src={"/src/assets/doctor-cardiology-1.jpg"}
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
                          {"طبيب عام"}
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
                        {"4.5"}
                      </span>
                      <span className="text-sm text-gray-500">
                        ( {"120"} تقييم )
                      </span>
                    </div>

                    {/* Experience & Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 text-sm text-gray-600">
                      <div className="flex items-center">
                        <FiAward className="h-4 w-4 mr-2 text-green-500" />
                        <span>5 سنوات خبرة</span>
                      </div>
                      <div className="flex items-center">
                        <FiMapPin className="h-4 w-4 mr-2 text-red-500" />
                        <span className="truncate">مراكش</span>
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            isSelected
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          العربية , الفرنسية, الإنجليزية
                        </span>
                      </div>
                    </div>

                    {/* Education */}
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">التعليم:</span>{" "}
                      {"جامعة محمد الخامس، كلية الطب، 2010"}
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
      )}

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
