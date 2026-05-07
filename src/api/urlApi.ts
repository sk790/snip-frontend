import axiosInstance from "./axiosInstance";

export const urlApi = {
  shorten: (data: {
    originalUrl: string;
    startDate?: Date;
    expiresAt?: Date;
    password?: string;
    customUrlCode?: string;
    isQr?: boolean;
  }) => axiosInstance.post("/shorten", data),

  getUrls: (params: {
    status?: string;
    search?: string;
    type?: string;
    page?: number;
    limit?: number;
  }) => axiosInstance.get("/api/urls", { params }),

  deleteUrl: (id: string) => axiosInstance.delete(`/api/urls/${id}`),

  getAnalytics: (urlCode: string) => axiosInstance.get(`/analytics/${urlCode}`),

  unlock: (urlCode: string, password: string) =>
    axiosInstance.post(`/verify-password`, { code:urlCode, password }),
};
