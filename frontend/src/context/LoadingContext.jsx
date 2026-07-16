import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import PageLoader from "../components/common/PageLoader";

const LoadingContext = createContext(null);

export const LoadingProvider = ({
  children,
}) => {
  const [loading, setLoading] =
    useState(false);

  const showLoader = () => {
    setLoading(true);
  };

  const hideLoader = () => {
    setLoading(false);
  };

  const value = useMemo(
    () => ({
      loading,
      showLoader,
      hideLoader,
      setLoading,
    }),
    [loading]
  );

  return (
    <LoadingContext.Provider value={value}>
      {loading && <PageLoader />}

      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context =
    useContext(LoadingContext);

  if (!context) {
    throw new Error(
      "useLoading must be used within LoadingProvider."
    );
  }

  return context;
};

export default LoadingContext;