import api from './api'
import type { MenuItem, Notification, Reservation, Review, User } from './dashboard-types'

type ApiEnvelope<T> = {
  success: boolean
  message?: string
  token?: string
  user?: User
  items?: T[]
  reservations?: Reservation[]
  reviews?: Review[]
  notifications?: Notification[]
  reservation?: Reservation
  review?: Review
}

export type AuthPayload = {
  name?: string
  email: string
  password: string
  phone?: string
}

export const getErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response
    return response?.data?.message || fallback
  }

  return fallback
}

export const signup = async (payload: AuthPayload) => api.post<ApiEnvelope<User>>('/api/auth/signup', payload)
export const login = async (payload: Pick<AuthPayload, 'email' | 'password'>) => api.post<ApiEnvelope<User>>('/api/auth/login', payload)
export const logout = async () => api.post('/api/auth/logout')
export const forgotPassword = async (email: string) => api.post('/api/auth/forgot-password', { email })
export const resetPassword = async (token: string, password: string) => api.post('/api/auth/reset-password', { token, password })
export const getCurrentUser = async () => api.get<ApiEnvelope<User>>('/api/auth/me')
export const updateProfile = async (payload: Partial<Pick<User, 'name' | 'email' | 'phone' | 'avatar'>>) => api.patch<ApiEnvelope<User>>('/api/auth/me', payload)
export const changePassword = async (currentPassword: string, newPassword: string) => api.post('/api/auth/change-password', { currentPassword, newPassword })

export const getMyReservations = async () => api.get<ApiEnvelope<Reservation>>('/api/reservations/me')
export const createReservation = async (payload: {
  fullName: string
  email: string
  phone: string
  guests: number
  date: string
  time: string
  tablePreference: string
  specialRequests: string
}) => api.post<ApiEnvelope<Reservation>>('/api/reservations', payload)
export const cancelReservation = async (id: string) => api.patch<ApiEnvelope<Reservation>>(`/api/reservations/${id}/cancel`)

export const getMenuItems = async (params?: { search?: string; category?: string }) => api.get<ApiEnvelope<MenuItem>>('/api/menu', { params })

export const getMyReviews = async () => api.get<ApiEnvelope<Review>>('/api/reviews/me')
export const createReview = async (payload: { menuItem: string; rating: number; comment: string }) => api.post<ApiEnvelope<Review>>('/api/reviews', payload)

export const getNotifications = async () => api.get<ApiEnvelope<Notification>>('/api/notifications')
export const getMyNotifications = async () => getNotifications()
export const markNotificationRead = async (id: string) => api.patch(`/api/notifications/${id}/read`)
