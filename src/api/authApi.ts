import axiosInstance from "./axiosInstance";

export const authApi = {
  login: (data: any) => axiosInstance.post("/api/auth/login", data),
  register: (data: any) => axiosInstance.post("/api/auth/register", data),
};
