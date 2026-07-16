import { useState, useCallback } from "react";
import toast from "react-hot-toast";

const useApi = (apiFunction) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...params) => {
      try {
        setLoading(true);
        setError(null);

        const response = await apiFunction(...params);

        setData(response);

        return response;
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Something went wrong.";

        setError(message);

        toast.error(message);

        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction]
  );

  const reset = () => {
    setLoading(false);
    setData(null);
    setError(null);
  };

  return {
    loading,
    data,
    error,
    execute,
    reset,
  };
};

export default useApi;