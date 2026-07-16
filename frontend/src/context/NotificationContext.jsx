import {
  createContext,
  useContext,
  useMemo,
} from "react";
import toast from "react-hot-toast";

const NotificationContext = createContext(null);

export const NotificationProvider = ({
  children,
}) => {
  const success = (
    message,
    options = {}
  ) => {
    toast.success(message, options);
  };

  const error = (
    message,
    options = {}
  ) => {
    toast.error(message, options);
  };

  const loading = (
    message,
    options = {}
  ) => {
    return toast.loading(
      message,
      options
    );
  };

  const dismiss = (toastId) => {
    toast.dismiss(toastId);
  };

  const promise = (
    promiseInstance,
    messages
  ) => {
    return toast.promise(
      promiseInstance,
      {
        loading:
          messages.loading ||
          "Loading...",
        success:
          messages.success ||
          "Success",
        error:
          messages.error ||
          "Something went wrong",
      }
    );
  };

  const custom = (
    component,
    options = {}
  ) => {
    toast.custom(component, options);
  };

  const value = useMemo(
    () => ({
      success,
      error,
      loading,
      dismiss,
      promise,
      custom,
    }),
    []
  );

  return (
    <NotificationContext.Provider
      value={value}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(
    NotificationContext
  );

  if (!context) {
    throw new Error(
      "useNotification must be used inside NotificationProvider."
    );
  }

  return context;
};

export default NotificationContext;