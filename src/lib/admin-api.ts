import api from './api'
import { getErrorMessage } from './dashboard-api'
import type { AdminAnalytics, AdminMenuItem, AdminReservation, AdminReview, GalleryItem } from './admin-types'
import type { User } from './dashboard-types'

type AdminEnvelope<T> = {
  success: boolean
  message?: string
  analytics?: AdminAnalytics
  reservations?: AdminReservation[]
  users?: User[]
  menuItems?: AdminMenuItem[]
  galleryItems?: GalleryItem[]
  reviews?: AdminReview[]
  reservation?: AdminReservation
  menuItem?: AdminMenuItem
  galleryItem?: GalleryItem
  review?: AdminReview
  user?: User
  recipients?: number
}

export const adminGetError = (error: unknown, fallback: string) => getErrorMessage(error, fallback)

export const getAdminMe = () => api.get<{ success: boolean; user: User }>('/api/auth/me')
export const getAdminAnalytics = () => api.get<AdminEnvelope<AdminAnalytics>>('/api/admin/analytics')
export const getAdminReservations = () => api.get<AdminEnvelope<AdminReservation>>('/api/admin/reservations')
export const updateReservationStatus = (id: string, status: AdminReservation['status']) => api.patch<AdminEnvelope<AdminReservation>>(`/api/admin/reservations/${id}/status`, { status })
export const deleteAdminReservation = (id: string) => api.delete<AdminEnvelope<AdminReservation>>(`/api/admin/reservations/${id}`)
export const getAdminUsers = () => api.get<AdminEnvelope<User>>('/api/admin/users')
export const toggleUserBan = (id: string, isBanned: boolean) => api.patch<AdminEnvelope<User>>(`/api/admin/users/${id}/ban`, { isBanned })

export const getAdminMenuItems = () => api.get<AdminEnvelope<AdminMenuItem>>('/api/admin/menu')
export const createAdminMenuItem = (payload: FormData) => api.post<AdminEnvelope<AdminMenuItem>>('/api/admin/menu', payload, { headers: { 'Content-Type': 'multipart/form-data' } })
export const updateAdminMenuItem = (id: string, payload: FormData) => api.patch<AdminEnvelope<AdminMenuItem>>(`/api/admin/menu/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } })
export const deleteAdminMenuItem = (id: string) => api.delete<AdminEnvelope<AdminMenuItem>>(`/api/admin/menu/${id}`)

export const getGalleryItems = () => api.get<AdminEnvelope<GalleryItem>>('/api/admin/gallery')
export const createGalleryItem = (payload: FormData) => api.post<AdminEnvelope<GalleryItem>>('/api/admin/gallery', payload, { headers: { 'Content-Type': 'multipart/form-data' } })
export const deleteGalleryItem = (id: string) => api.delete<AdminEnvelope<GalleryItem>>(`/api/admin/gallery/${id}`)

export const getAdminReviews = () => api.get<AdminEnvelope<AdminReview>>('/api/admin/reviews')
export const updateReviewApproval = (id: string, published: boolean) => api.patch<AdminEnvelope<AdminReview>>(`/api/admin/reviews/${id}/approval`, { published })

export const sendPromotionalEmail = (payload: { subject: string; message: string }) => api.post<AdminEnvelope<unknown>>('/api/admin/emails/promotional', payload)

export const adminLogout = () => api.post('/api/auth/logout')
