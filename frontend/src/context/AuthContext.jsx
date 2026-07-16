import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";

import authService from "../services/authService";
import {
  getToken,
  saveToken,
  removeToken,
  getUser,
  saveUser,
  removeUser,
} from "../utils/storage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getUser());
  const [token, setToken] = useState(getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initialize();
  }, []);

  const initialize = async () => {
    try {
      const storedToken = getToken();

      if (!storedToken) {
        setLoading(false);
        return;
      }

      const response = await authService.getProfile();

      const currentUser =
        response?.user ||
        response?.data?.user ||
        null;

      if (currentUser) {
        setUser(currentUser);
        saveUser(currentUser);
      }
    } catch (error) {
      removeToken();
      removeUser();
      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const response = await authService.login(credentials);

    const authToken =
      response?.token ||
      response?.accessToken ||
      response?.data?.token;

    const currentUser =
      response?.user ||
      response?.data?.user;

    if (authToken) {
      saveToken(authToken);
      setToken(authToken);
    }

    if (currentUser) {
      saveUser(currentUser);
      setUser(currentUser);
    }

    toast.success("Welcome back!");

    return response;
  };

  const register = async (userData) => {
    const response = await authService.register(userData);

    toast.success("Account created successfully!");

    return response;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {}

    removeToken();
    removeUser();

    setToken(null);
    setUser(null);

    toast.success("Logged out successfully.");
  };

  const updateProfile = (updatedUser) => {
    setUser(updatedUser);
    saveUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;