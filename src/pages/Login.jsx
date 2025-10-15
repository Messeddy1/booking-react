import { useEffect, useState } from "react";
import { useApi } from "../context/UseApi.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { Login, loading, error, setToken } = useApi();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const HandleChange = (field, value) => {
    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (validateFields()) {
        const response = await Login("login", formData);
        if (response) {
          localStorage.setItem("token", response.token);
          setToken(response.token);          
          setTimeout(() => {
            navigate("/dashboard");
          }, 100);
        }
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const validateFields = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const newErrors = {};
    if (!formData.email?.trim() || !emailRegex.test(formData.email))
      newErrors.email = true;
    if (formData.password?.trim() === "") newErrors.password = true;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  useEffect(() => {
    if (formData.email || formData.password) {
      validateFields();
    }
  }, [formData]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={HandleSubmit}>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="email"
            >
              Email <span className="text-red-600">*</span>
            </label>
            <input
              className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.email
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
              onChange={(e) => HandleChange("email", e.target.value)}
              type="text"
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">Please enter a valid email</p>
            )}
            {error && error?.email && (
              <p className="text-red-500 text-xs">{error.email}</p>
            )}
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="password"
            >
              Password <span className="text-red-600">*</span>
            </label>
            <input
              className={`w-full rounded-lg p-3 border-2 transition-all duration-200 
                    ${
                      errors.password
                        ? "border-red-500 bg-red-50 focus:ring-2 focus:ring-red-300"
                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }
                  `}
              id="password"
              type="password"
              onChange={(e) => HandleChange("password", e.target.value)}
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-red-500 text-xs">Password is required</p>
            )}
            {error && error?.password && (
              <p className="text-red-500 text-xs">{error.password}</p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <button
              className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline
                    ${
                      loading || Object.keys(errors).length > 0
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }
                  `}
              type="submit"
              disabled={loading || Object.keys(errors).length > 0}
            >
              {loading ? "Loading..." : "Sign In"}
            </button>
            <a
              className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
              href="#"
            >
              Forgot Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
