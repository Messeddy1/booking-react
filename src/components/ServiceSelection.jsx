
import { FiHeart, FiCpu, FiEye, FiZap } from "react-icons/fi";

const services = [
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Heart and cardiovascular care",
    duration: "45 min",
    price: "$150",
    icon: FiHeart,
  },
  {
    id: "neurology",
    name: "Neurology",
    description: "Brain and nervous system care",
    duration: "60 min",
    price: "$200",
    icon: FiCpu,
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology",
    description: "Eye and vision care",
    duration: "30 min",
    price: "$120",
    icon: FiEye,
  },
  {
    id: "general",
    name: "General Practice",
    description: "Primary healthcare and checkups",
    duration: "30 min",
    price: "$80",
    icon: FiZap,
  },
];

export const ServiceSelection = ({ selectedService, onServiceSelect }) => {
  const handleClick = (service) => {
    const serviceDetails = {
      id: service.id,
      name: service.name,
      description: service.description,
      duration: service.duration,
      price: service.price,
    };
    onServiceSelect(service.id, serviceDetails);
  };

  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">
        Choose a Service
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => {
          const Icon = service.icon;
          const isSelected = selectedService === service.id;

          return (
            <div
              key={service.id}
              onClick={() => handleClick(service)}
              className={`cursor-pointer border-2 p-6 rounded-md transition-all duration-300 ${
                isSelected
                  ? "border-blue-600 bg-blue-50 shadow"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`rounded-lg p-3 transition-colors duration-300 ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {service.name}
                  </h3>
                  <p className="mb-3 text-sm text-gray-500">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{service.duration}</span>
                    <span className="font-semibold text-blue-600">
                      {service.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
