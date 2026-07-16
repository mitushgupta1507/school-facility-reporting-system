import { useCallback, useEffect, useState } from "react";

const useFetch = (
  fetchFunction,
  dependencies = [],
  immediate = true
) => {
  const [data, setData] = useState(null);

  const [loading, setLoading] =
    useState(immediate);

  const [error, setError] =
    useState(null);

  const fetchData = useCallback(
    async (...params) => {
      try {
        setLoading(true);
        setError(null);

        const response =
          await fetchFunction(...params);

        setData(response);

        return response;
      } catch (err) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Something went wrong."
        );

        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchFunction]
  );

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [...dependencies]);

  const refetch = (...params) =>
    fetchData(...params);

  return {
    data,
    loading,
    error,
    refetch,
    setData,
  };
};

export default useFetch;