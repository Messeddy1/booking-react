// src/context/ApiContext.jsx
import { createContext, useContext, useState } from "react";
import axios from "axios";

// Create context
const ApiContext = createContext();

// Provider component
export const ApiProvider = ({ children }) => {
  axios.defaults.withCredentials = true;
  axios.defaults.withXSRFToken = true;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [error, setError] = useState(null);

  const apiUrl = "http://localhost:8000/api";

  const getAll = async (endpoint, token = null) => {
    setLoading(true);
    try {
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const response = await axios.get(`${apiUrl}/${endpoint}`, { headers });
      setData(response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || "حدث خطأ غير متوقع");
      console.error(err.response?.data);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getDoctors = async (endpoint, params) => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/${endpoint}/${params}`);
      setData(response.data);

      setError(null);
      return response.data;
    } catch (err) {
      setError(err);
      console.error(err.response?.data);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getById = async (endpoint, id) => {
    setLoading(true);
    try {
      const response = await axios.get(`${apiUrl}/${endpoint}/${id}`);
      setData(response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError(err);
      console.error(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // POST
  const create = async (endpoint, payload, token = null) => {
    setCreateLoading(true);
    try {
      const headers = token
        ? {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          }
        : {};
      const response = await axios.post(`${apiUrl}/${endpoint}`, payload, {
        headers,
      });
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong" || err);
      return null;
    } finally {
      setCreateLoading(false);
    }
  };

  // PUT
  const update = async (endpoint, id = null, payload, token = null) => {
    setUpdateLoading(true);
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        }
      : {};
    try {
      const response = await axios.post(
        `${apiUrl}/${endpoint}/${id}`,
        payload,
        {
          headers,
        }
      );
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setUpdateLoading(false);
    }
  };

  // DELETE
  const remove = async (endpoint, id, token) => {
    setDeleteLoading(true);
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        }
      : {};
    try {
      const response = await axios.delete(`${apiUrl}/${endpoint}/${id}`, {
        headers,
      });
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setDeleteLoading(false);
    }
  };
  const Login = async (endpoint, payload) => {
    setLoading(true);
    try {
      const response = await axios.post(`${apiUrl}/${endpoint}`, payload);
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setLoading(false);
    }
  };
  const Logout = async (endpoint, token = null) => {
    setLoading(true);
    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
    try {
      const response = await axios.post(
        `${apiUrl}/${endpoint}`,
        {},
        { headers }
      );
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.errors || "Something went wrong");
      return null;
    } finally {
      setLoading(false);
    }
  };
  return (
    <ApiContext.Provider
      value={{
        data,
        loading,
        error,
        getAll,
        getById,
        create,
        update,
        remove,
        Login,
        getDoctors,
        setToken,
        token,
        deleteLoading,
        createLoading,
        updateLoading,
        Logout,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

// Custom hook for using context
export const useApi = () => useContext(ApiContext);
