import { apiRequest } from "./queryClient";
import type { Space, Booking } from "@shared/schema";
import type { BookingFormData } from "../types";

export const spacesApi = {
  getAll: () => fetch("/api/spaces").then(res => res.json()) as Promise<Space[]>,
  getById: (id: number) => fetch(`/api/spaces/${id}`).then(res => res.json()) as Promise<Space>,
  create: (data: any) => apiRequest("POST", "/api/spaces", data),
  update: (id: number, data: any) => apiRequest("PUT", `/api/spaces/${id}`, data),
  delete: (id: number) => apiRequest("DELETE", `/api/spaces/${id}`),
};

export const bookingsApi = {
  getAll: () => fetch("/api/bookings").then(res => res.json()) as Promise<Booking[]>,
  getBySpace: (spaceId: number) => fetch(`/api/bookings/space/${spaceId}`).then(res => res.json()) as Promise<Booking[]>,
  getUserBookings: () => fetch("/api/bookings/user").then(res => res.json()),
  create: (data: BookingFormData) => apiRequest("POST", "/api/bookings", data),
  update: (id: number, data: any) => apiRequest("PUT", `/api/bookings/${id}`, data),
  delete: (id: number) => apiRequest("DELETE", `/api/bookings/${id}`),
};
