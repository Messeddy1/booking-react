import { BiSave } from "react-icons/bi";
import { BsHourglassBottom } from "react-icons/bs";
import { BiAlarmOff } from "react-icons/bi";
import { GiSandsOfTime } from "react-icons/gi";
import { BiTime } from "react-icons/bi";
import { BiCalendarEvent } from "react-icons/bi";
import { BiCalendarCheck } from "react-icons/bi";
import { useState } from "react";
import { FaClock } from "react-icons/fa";

export default function WorkDays() {
  const [formData, setFormData] = useState({
    days: [
      { day: "Monday", from: "09:00", to: "17:00", steps: 30, is_off: false },
      { day: "Tuesday", from: "09:00", to: "17:00", steps: 30, is_off: false },
      {
        day: "Wednesday",
        from: "09:00",
        to: "17:00",
        steps: 30,
        is_off: false,
      },
      { day: "Thursday", from: "09:00", to: "17:00", steps: 30, is_off: false },
      { day: "Friday", from: "09:00", to: "17:00", steps: 30, is_off: false },
      { day: "Saturday", from: "09:00", to: "13:00", steps: 30, is_off: false },
      { day: "Sunday", from: "09:00", to: "17:00", steps: 30, is_off: true },
    ],
  });

  const [hasChanges, setHasChanges] = useState(false);

  // Day colors for visual variety
  const dayColors = {
    Monday: "bg-blue-400 ",
    Tuesday: "bg-green-400",
    Wednesday: "bg-purple-400 ",
    Thursday: "bg-orange-400 ",
    Friday: "bg-pink-400",
    Saturday: "bg-indigo-400",
    Sunday: "bg-red-400 ",
  };

  const updateDay = (index, field, value) => {
    const newDays = [...formData.days];
    newDays[index][field] = value;
    setFormData({ days: newDays });
    setHasChanges(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Days:", formData.days);
    setHasChanges(false);
    // Simulate save success
    const button = e.target.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.textContent = "Saved!";
    button.classList.add("bg-green-600");
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("bg-green-600");
    }, 2000);
  };

  const formatTime = (time) => {
    return new Date(`1970-01-01T${time}:00`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const calculateHours = (from, to, isOff) => {
    if (isOff) return 0;
    const fromTime = new Date(`1970-01-01T${from}:00`);
    const toTime = new Date(`1970-01-01T${to}:00`);
    const diff = (toTime - fromTime) / (1000 * 60 * 60);
    return diff > 0 ? diff : 0;
  };

  const totalHours = formData.days.reduce(
    (total, day) => total + calculateHours(day.from, day.to, day.is_off),
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="p-3  bg-blue-500  rounded-xl shadow-lg">
            <FaClock className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Work Schedule</h1>
            <p className="text-gray-600">
              Configure your weekly working hours and availability
            </p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="flex items-center gap-6 mt-4 p-4  bg-blue-50  rounded-xl border border-blue-100">
          <div className="flex items-center gap-2">
            <BiCalendarCheck className="text-blue-600" />
            <span className="text-sm text-gray-600">Total Hours:</span>
            <span className="font-bold text-blue-600">{totalHours}h/week</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Active Days:</span>
            <span className="font-bold text-green-600">
              {formData.days.filter((day) => !day.is_off).length}/7
            </span>
          </div>
          {hasChanges && (
            <div className="flex items-center gap-2 text-orange-600">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Unsaved changes</span>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gray-100 p-6 border-b border-gray-200">
          <div className="grid grid-cols-6 gap-4 items-center text-sm font-semibold text-gray-700">
            <div className="flex items-center gap-2">
              <BiCalendarEvent size={20} />
              Day
            </div>
            <div className="flex items-center gap-2 justify-center">
              <BiTime size={20} />
              Start Time
            </div>
            <div className="flex items-center gap-2 justify-center">
              <BiTime size={20} />
              End Time
            </div>
            <div className="flex items-center gap-2 justify-center">
              <GiSandsOfTime size={20} />
              Interval (min)
            </div>
            <div className="flex items-center gap-2 justify-center">
              {" "}
              <BsHourglassBottom size={20} />
              Hours
            </div>
            <div className="flex items-center gap-2 justify-center">
              <BiAlarmOff size={20} />
              Status
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {formData.days.map((day, index) => (
              <div
                key={day.day}
                className={`grid grid-cols-6 gap-4 items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                  day.is_off
                    ? "bg-gray-50 border-gray-200 opacity-60"
                    : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-md"
                }`}
              >
                {/* Day Name */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-8 rounded-full bg-gradient-to-b ${
                      dayColors[day.day]
                    }`}
                  ></div>
                  <div>
                    <div className="font-semibold text-gray-900">{day.day}</div>
                    <div className="text-xs text-gray-500">
                      {day.is_off
                        ? "Day Off"
                        : `${calculateHours(day.from, day.to, day.is_off)}h`}
                    </div>
                  </div>
                </div>

                {/* From Time */}
                <div className="flex flex-col items-center">
                  <input
                    type="time"
                    value={day.from}
                    onChange={(e) => updateDay(index, "from", e.target.value)}
                    disabled={day.is_off}
                    className={`px-3 py-2 border-2 rounded-lg text-center font-medium transition-all duration-200 ${
                      day.is_off
                        ? "bg-gray-100 border-gray-200 text-gray-400"
                        : "border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-blue-300"
                    }`}
                  />
                  {!day.is_off && (
                    <span className="text-xs text-gray-500 mt-1">
                      {formatTime(day.from)}
                    </span>
                  )}
                </div>

                {/* To Time */}
                <div className="flex flex-col items-center">
                  <input
                    type="time"
                    value={day.to}
                    onChange={(e) => updateDay(index, "to", e.target.value)}
                    disabled={day.is_off}
                    className={`px-3 py-2 border-2 rounded-lg text-center font-medium transition-all duration-200 ${
                      day.is_off
                        ? "bg-gray-100 border-gray-200 text-gray-400"
                        : "border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-blue-300"
                    }`}
                  />
                  {!day.is_off && (
                    <span className="text-xs text-gray-500 mt-1">
                      {formatTime(day.to)}
                    </span>
                  )}
                </div>

                {/* Steps */}
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <input
                      type="number"
                      min="15"
                      max="120"
                      step="15"
                      value={day.steps}
                      onChange={(e) =>
                        updateDay(index, "steps", parseInt(e.target.value))
                      }
                      disabled={day.is_off}
                      className={`w-20 px-3 py-2 border-2 rounded-lg text-center font-medium transition-all duration-200 ${
                        day.is_off
                          ? "bg-gray-100 border-gray-200 text-gray-400"
                          : "border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 hover:border-blue-300"
                      }`}
                    />
                  </div>
                  {!day.is_off && (
                    <span className="text-xs text-gray-500 mt-1">minutes</span>
                  )}
                </div>

                {/* Hours Display */}
                <div className="text-center">
                  <div
                    className={`text-lg font-bold ${
                      day.is_off ? "text-gray-400" : "text-blue-600"
                    }`}
                  >
                    {day.is_off
                      ? "—"
                      : `${calculateHours(day.from, day.to, day.is_off)}h`}
                  </div>
                </div>

                {/* Off Toggle */}
                <div className="flex justify-center">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={day.is_off}
                      onChange={(e) =>
                        updateDay(index, "is_off", e.target.checked)
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-2.5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                    <span
                      className={`ml-3 text-sm font-medium ${
                        day.is_off ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {day.is_off ? "Off" : "Active"}
                    </span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Weekly Total: </span>
              <span className="font-bold text-blue-600">
                {totalHours} hours
              </span>
              <span className="mx-2">•</span>
              <span className="font-medium">Average: </span>
              <span className="font-bold text-green-600">
                {(
                  totalHours /
                    formData.days.filter((day) => !day.is_off).length || 0
                ).toFixed(1)}
                h/day
              </span>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!hasChanges}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform ${
                hasChanges
                  ? "bg-indigo-600  hover:bg-indigo-700  text-white shadow-lg hover:shadow-xl active:scale-95"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <BiSave size={20} />
              {hasChanges ? "Save Changes" : "No Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
