import type { MenuItem, Review, User } from './dashboard-types'

export type AdminAnalytics = {
  reservationCount: number
  userCount: number
  menuCount: number
  reviewCount: number
  galleryCount: number
  revenue: number
  reservationBreakdown: Array<{ _id: string; count: number }>
  reviewBreakdown: Array<{ _id: string; count: number }>
}

export type AdminReservation = {
  _id: string
  user: User | string
  fullName: string
  email: string
  phone: string
  guests: number
  estimatedRevenue: number
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'completed'
  tablePreference: string
  specialRequests?: string
  createdAt: string
}

export type GalleryItem = {
  _id: string
  title: string
  imageUrl: string
  publicId: string
  category: string
  caption?: string
  createdAt: string
}

export type AdminReview = Review & {
  user: User | string
  published: boolean
}

export type AdminMenuItem = MenuItem
