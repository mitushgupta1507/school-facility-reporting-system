import api from "./api";

const workerService = {
  getAllWorkers: async (params = {}) => {
    const response = await api.get("/workers", {
      params,
    });

    return response.data;
  },

  getWorkerById: async (id) => {
    const response = await api.get(
      `/workers/${id}`
    );

    return response.data;
  },

  createWorker: async (workerData) => {
    const response = await api.post(
      "/workers",
      workerData
    );

    return response.data;
  },

  updateWorker: async (id, workerData) => {
    const response = await api.put(
      `/workers/${id}`,
      workerData
    );

    return response.data;
  },

  deleteWorker: async (id) => {
    const response = await api.delete(
      `/workers/${id}`
    );

    return response.data;
  },

  uploadWorkerPhoto: async (
    id,
    formData
  ) => {
    const response = await api.post(
      `/workers/${id}/photo`,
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

  getAvailableWorkers: async () => {
    const response = await api.get(
      "/workers/available"
    );

    return response.data;
  },

  getVerifiedWorkers: async () => {
    const response = await api.get(
      "/workers/verified"
    );

    return response.data;
  },

  searchWorkers: async (keyword) => {
    const response = await api.get(
      "/workers/search",
      {
        params: {
          keyword,
        },
      }
    );

    return response.data;
  },

  updateAvailability: async (
    id,
    availability
  ) => {
    const response = await api.patch(
      `/workers/${id}/availability`,
      {
        availability,
      }
    );

    return response.data;
  },
};

export default workerService;