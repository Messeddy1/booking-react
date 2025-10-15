import { useApi } from "../context/UseApi";
import { useEffect, useState } from "react";

export const ServiceSelection = ({ selectedService, onServiceSelect }) => {
  const [services, setServices] = useState([]);
  const { getAll, loading, error } = useApi();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const services = await getAll("services");
        if (services) {
          setServices(services);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchData();
  }, []);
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
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {services ? (
            services.map((service) => {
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
                      className={`rounded p-1 w-16 h-16  transition-colors duration-300 ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w- h-full flex justify-center items-center font-bold text-2xl">
                          {" "}
                          {service.name?.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg font-semibold text-gray-900">
                        {service.name}
                      </h3>
                      <p className="mb-3 text-sm text-gray-500">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-blue-600">
                          {service.price} MAD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-gray-500">
              No services found
            </div>
          )}
        </div>
      )}
    </div>
  );
};
