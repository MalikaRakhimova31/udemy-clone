import axios, { AxiosError, AxiosInstance, AxiosResponse } from "axios";

export const apiClient: AxiosInstance = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.status === 200) {
      // successful response case
    }
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 404) {
      return Promise.reject(new Error("Resource not found (404)"));
    }
    return Promise.reject(error);
  }
);

export default apiClient;
