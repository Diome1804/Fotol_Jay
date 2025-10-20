import axios from "axios"
import type { User, Product, Notification, ApiResponse } from "./types"

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || "http://localhost:5000/api"

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})


// Auth API
export const authApi = {
  register: (data: { email: string; password: string; name: string; phone?: string }) =>
    api.post<{ user: User }>("/auth/register", data),

  login: (data: { email: string; password: string }) => api.post<{ user: User }>("/auth/login", data),

  logout: () => api.post("/auth/logout"),
}

// Products API
export const productsApi = {
  getAll: (params?: { category?: string; search?: string; page?: number; limit?: number }) => api.get<{
    products: Product[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>("/products", { params }),

  getById: (id: string) => api.get<{ product: Product }>(`/products/${id}`),

  create: (data: FormData) =>
    api.post<{ product: Product }>("/products", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  update: (id: string, data: Partial<Product>) => api.put<{ product: Product }>(`/products/${id}`, data),

  delete: (id: string) => api.delete<ApiResponse<void>>(`/products/${id}`),

  getMyProducts: () => api.get<{ products: Product[] }>("/products/my"),
}

// Moderation API
export const moderationApi = {
  getPending: () => api.get<{ products: Product[] }>("/moderation/pending"),

  approve: (id: string, comment?: string) => api.put<ApiResponse<void>>(`/moderation/${id}/approve`, { comment }),

  reject: (id: string, comment?: string) => api.put<ApiResponse<void>>(`/moderation/${id}/reject`, { comment }),
}

// Admin API
export const adminApi = {
  getUsers: () => api.get<{ users: User[] }>("/admin/users"),

  updateUserRole: (id: string, role: string) => api.put<ApiResponse<User>>(`/admin/users/${id}/role`, { role }),
}

// Notifications API
export const notificationsApi = {
  getAll: () => api.get<{ notifications: Notification[] }>("/notifications"),

  markAsRead: (id: number) => api.put<ApiResponse<void>>(`/notifications/${id}/read`),
}
