import axios from "axios";
import toast from "react-hot-toast";
import { getToken, logout } from "../utils/storage";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (!error.response) {
      toast.error(
        "Network error. Please check your internet connection."
      );

      return Promise.reject(error);
    }

    const { status, data } = error.response;

    switch (status) {
      case 400:
        toast.error(data?.message || "Bad Request");
        break;

      case 401:
        toast.error("Session expired. Please login again.");
        logout();
        window.location.href = "/login";
        break;

      case 403:
        toast.error("Access denied.");
        break;

      case 404:
        toast.error(data?.message || "Resource not found.");
        break;

      case 409:
        toast.error(data?.message || "Conflict occurred.");
        break;

      case 422:
        toast.error(data?.message || "Validation failed.");
        break;

      case 500:
        toast.error("Internal server error.");
        break;

      default:
        toast.error(
          data?.message || "Something went wrong."
        );
    }

    return Promise.reject(error);
  }
);

export default api;