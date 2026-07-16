import api from "./api";

const userService = {
  getAllUsers: async (params = {}) => {
    const response = await api.get("/users", {
      params,
    });

    return response.data;
  },

  getUserById: async (id) => {
    const response = await api.get(
      `/users/${id}`
    );

    return response.data;
  },

  createUser: async (userData) => {
    const response = await api.post(
      "/users",
      userData
    );

    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await api.put(
      `/users/${id}`,
      userData
    );

    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(
      `/users/${id}`
    );

    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put(
      "/users/profile",
      profileData
    );

    return response.data;
  },

  uploadProfileImage: async (
    formData
  ) => {
    const response = await api.post(
      "/users/profile/image",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  getDashboard: async () => {
    const response = await api.get(
      "/users/dashboard"
    );

    return response.data;
  },

  getNotifications: async () => {
    const response = await api.get(
      "/users/notifications"
    );

    return response.data;
  },

  markNotificationAsRead: async (
    notificationId
  ) => {
    const response = await api.patch(
      `/users/notifications/${notificationId}`
    );

    return response.data;
  },
};

export default userService;