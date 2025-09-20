import React, { useState } from "react";
import { format, addDays } from "date-fns";

export const DateTimeSelection = ({ selectedDateTime, onDateTimeSelect }) => {
  const [selectedDate, setSelectedDate] = useState(
    selectedDateTime.date || null
  );
  const [timeSelected, setTimeSelected] = useState(
    selectedDateTime.time || null
  );

  // Time slots with availability
  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
  ].map((time) => ({
    time,
    available: Math.random() > 0.3, // Random availability for demo
  }));

  // Generate 7 days starting today
  const days = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(new Date(), i);
    days.push({
      date: format(date, "yyyy-MM-dd"),
      formatted: format(date, "EEEE, MMM d"),
      shortFormat: format(date, "MMM d"),
      dayName: format(date, "EEEE"),
      isToday: i === 0,
    });
  }

  const handleDateSelect = (dayData) => {
    setSelectedDate(dayData.date);

    // Clear time selection when date changes
    if (timeSelected && selectedDate !== dayData.date) {
      setTimeSelected(null);
    }

    // Update parent component
    const dateTimeData = {
      date: dayData.date,
      time: timeSelected || "",
    };

    const displayData = {
      date: dayData.date,
      dateFormatted: dayData.formatted,
      time: timeSelected || "",
      fullDateTime: timeSelected
        ? `${dayData.formatted} at ${timeSelected}`
        : `${dayData.formatted} (Time not selected)`,
    };

    onDateTimeSelect(dateTimeData, displayData);
  };

  const handleTimeSelect = (time) => {
    setTimeSelected(time);

    // Update parent component
    const dateTimeData = {
      date: selectedDate || "",
      time,
    };

    const selectedDay = days.find((day) => day.date === selectedDate);
    const displayData = {
      date: selectedDate || "",
      dateFormatted: selectedDay?.formatted || "",
      time,
      fullDateTime: selectedDay
        ? `${selectedDay.formatted} at ${time}`
        : `${time} (Date not selected)`,
    };

    onDateTimeSelect(dateTimeData, displayData);
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">
        اختر التاريخ والوقت
      </h2>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Date Selection */}
        <div className="p-6 rounded-lg shadow-sm border-2 border-gray-100 bg-white">
          <h3 className="mb-4 text-lg font-semibold flex items-center text-gray-800">
            📅 اختر التاريخ
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {days.map((day) => {
              const isSelected = selectedDate && day.date === selectedDate;
              return (
                <button
                  key={day.date}
                  onClick={() => handleDateSelect(day)}
                  className={`p-4 rounded-lg transition-all border-2 text-left ${
                    isSelected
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
                        {day.dayName}
                      </div>
                      <div
                        className={`text-sm ${
                          isSelected ? "text-blue-100" : "text-gray-500"
                        }`}
                      >
                        {day.shortFormat}
                      </div>
                    </div>
                    {day.isToday && (
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          isSelected
                            ? "bg-blue-500 text-white"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        اليوم
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Selection */}
        <div className="p-6 rounded-lg shadow-sm border-2 border-gray-100 bg-white">
          <h3 className="mb-4 text-lg font-semibold flex items-center text-gray-800">
            ⏰ الأوقات المتاحة
          </h3>

          {selectedDate ? (
            <div>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>التاريخ المختار:</strong>{" "}
                  {days.find((d) => d.date === selectedDate)?.formatted}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {timeSlots.map((slot) => {
                  const isSelectedTime =
                    timeSelected && slot.time === timeSelected;
                  return (
                    <button
                      key={slot.time}
                      onClick={() => handleTimeSelect(slot.time)}
                      disabled={!slot.available}
                      className={`h-12 text-sm rounded-lg border-2 transition-all font-medium ${
                        isSelectedTime
                          ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                          : slot.available
                          ? "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                          : "border-gray-200 bg-gray-50 text-gray-400"
                      } ${
                        !slot.available
                          ? "cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                    >
                      {slot.time}
                      {!slot.available && (
                        <div className="text-xs mt-1">محجوز</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 text-6xl mb-4">🕐</div>
              <p className="text-gray-500">
                يرجى اختيار التاريخ أولاً لعرض الأوقات المتاحة
              </p>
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
                {days.find((d) => d.date === selectedDate)?.formatted} في الساعة{" "}
                {timeSelected}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
