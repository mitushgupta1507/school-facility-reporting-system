import api from "./api";

const issueService = {
  getAllIssues: async (params = {}) => {
    const response = await api.get("/issues", {
      params,
    });

    return response.data;
  },

  getIssueById: async (id) => {
    const response = await api.get(
      `/issues/${id}`
    );

    return response.data;
  },

  createIssue: async (issueData) => {
    const response = await api.post(
      "/issues",
      issueData
    );

    return response.data;
  },

  updateIssue: async (id, issueData) => {
    const response = await api.put(
      `/issues/${id}`,
      issueData
    );

    return response.data;
  },

  deleteIssue: async (id) => {
    const response = await api.delete(
      `/issues/${id}`
    );

    return response.data;
  },

  uploadIssueImages: async (id, formData) => {
    const response = await api.post(
      `/issues/${id}/images`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  },

  assignWorker: async (id, workerId) => {
    const response = await api.patch(
      `/issues/${id}/assign`,
      {
        workerId,
      }
    );

    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(
      `/issues/${id}/status`,
      {
        status,
      }
    );

    return response.data;
  },

  getMyIssues: async () => {
    const response = await api.get(
      "/issues/my"
    );

    return response.data;
  },

  getDashboardStats: async () => {
    const response = await api.get(
      "/issues/dashboard"
    );

    return response.data;
  },
};

export default issueService;