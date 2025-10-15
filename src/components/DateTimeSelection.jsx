import { useEffect, useState } from "react";
import { useApi } from "../context/UseApi";

export const DateTimeSelection = ({
  selectedDoctor,
  selectedDateTime,
  onDateTimeSelect,
}) => {
  const { getDoctors, loading, error } = useApi();
  const [days, setDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [timeSelected, setTimeSelected] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getDoctors("appointements", selectedDoctor);
        if (data) {
          setDays(data);
        }
      } catch (error) {
        console.error("Error fetching Dates:", error);
      }
    };
    if (selectedDoctor) fetch();
  }, [selectedDoctor]);
  console.log(days);

  const handleDateSelect = (dayData) => {
    setSelectedDate(dayData);
    if (selectedDate?.full_date !== dayData?.full_date) {
      setTimeSelected(null);
    }
    setTimeSelected(null);

    onDateTimeSelect(
      { date: dayData.full_date, time: "" },
      { date: dayData.full_date, time: "" }
    );
  };

  const handleTimeSelect = (time) => {
    setTimeSelected(time);
    onDateTimeSelect(
      { date: selectedDate.full_date, time },
      { date: selectedDate.full_date, time }
    );
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">
        اختر التاريخ والوقت
      </h2>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="p-6 rounded-lg shadow-sm border-2 border-gray-100 bg-white">
          <h3 className="mb-4 text-lg font-semibold flex items-center text-gray-800">
            📅 اختر التاريخ
          </h3>
          {loading && (
            <div className="text-center py-8">
              <div className="text-gray-400 text-6xl mb-4">⏳</div>
              <p className="text-gray-500">جاري التحميل...</p>
            </div>
          )}
          <div className="grid grid-cols-1 gap-3">
            {days?.map((day) => {
              const isSelected = selectedDate?.full_date === day.full_date;
              const isTimeSelected = selectedDateTime?.date === day.full_date;

              return (
                <button
                  key={day.date}
                  onClick={() => handleDateSelect(day)}
                  className={`p-4 rounded-lg transition-all border-2 text-left ${
                    isSelected || isTimeSelected
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                      : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div
                        className={`font-medium ${
                          isSelected ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {day.day_name}
                      </div>
                      <div
                        className={`text-sm ${
                          isSelected ? "text-blue-100" : "text-gray-500"
                        }`}
                      >
                        {day.full_date}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6 rounded-lg shadow-sm border-2 border-gray-100 bg-white">
          <h3 className="mb-4 text-lg font-semibold flex items-center text-gray-800">
            ⏰ الأوقات المتاحة
          </h3>
          {selectedDate?.off === true ||
          Object.values(selectedDate?.business_hours || {}).length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 text-6xl mb-4">🕐</div>
              <p className="text-gray-500">
                الطبيب غير متاح في هذا اليوم. يرجى اختيار تاريخ آخر.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Object.values(selectedDate?.business_hours || {}).map((time) => {
                const isReserved = selectedDate?.reserved_hours?.includes(time);
                const isSelected =
                  timeSelected === time ||
                  (selectedDate?.full_date === selectedDateTime?.date &&
                    selectedDateTime?.time === time);

                return (
                  <div key={time}>
                    {!isReserved ? (
                      <button
                        onClick={() => handleTimeSelect(time)}
                        className={`w-full p-3 rounded-xl border shadow-md transition-all font-medium ${
                          isSelected
                            ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                            : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                        }`}
                      >
                        {time}
                      </button>
                    ) : (
                      <div className="bg-gray-300 text-white font-semibold text-sm rounded-xl p-3 text-center cursor-not-allowed">
                        {time} (Reserved)
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {/* Selected Summary */}
      {selectedDate && timeSelected && (
        <div className="mt-8 p-6 bg-green-50 rounded-lg border-2 border-green-200">
          <div className="flex items-center text-green-800">
            <svg
              className="w-6 h-6 mr-3"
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
            <div>
              <div className="font-semibold">تم تحديد الموعد</div>
              <div className="text-sm">
                {selectedDate.full_date} <span className="ml-2">في الساعة</span>
                {timeSelected}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
