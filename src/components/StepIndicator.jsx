import { FiCheckCircle, FiCalendar, FiUser, FiActivity } from "react-icons/fi";

const steps = [
  { id: 1, title: "Choose Service", icon: FiCheckCircle },
  { id: 2, title: "Select Doctor", icon: FiUser },
  { id: 3, title: "Pick Date & Time", icon: FiCalendar },
  { id: 4, title: "Your Information", icon: FiActivity },
];

export const StepIndicator = ({ currentStep }) => {
  const progressWidth =
    currentStep === steps.length
      ? "100%"
      : `${((currentStep - 1) / (steps.length - 1)) * 100}%`;

  return (
    <div className="relative w-full">
      {/* الخط الرمادي */}
      <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-gray-200"></div>

      {/* الخط الأزرق */}
      <div
        className="absolute left-0 top-1/2 h-0.5 bg-blue-600 -translate-y-1/2 transition-all duration-500 ease-in-out"
        style={{ width: progressWidth }}
      ></div>

      <div className="relative flex justify-between">
        {steps.map((step) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className="flex flex-col items-center text-center"
              aria-current={isActive ? "step" : undefined}
              aria-label={step.title}
            >
              <div
                className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300
                  ${
                    isActive
                      ? "border-blue-600 bg-white text-blue-600 shadow-md"
                      : isCompleted
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-300 bg-gray-200 text-gray-400"
                  }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span
                className={`max-w-[100px] text-sm font-medium transition-colors duration-500
                  ${
                    isActive
                      ? "text-blue-600"
                      : isCompleted
                      ? "text-green-600"
                      : "text-gray-500"
                  }`}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
