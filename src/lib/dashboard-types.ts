export type User = {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role?: 'user' | 'admin'
  isBanned?: boolean
}

export type Reservation = {
  _id: string
  fullName: string
  email: string
  phone: string
  guests: number
  date: string
  time: string
  tablePreference: string
  specialRequests?: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
  confirmationEmailSent?: boolean
  createdAt: string
}

export type MenuItem = {
  _id: string
  name: string
  category: string
  description: string
  price: number
  image?: string
  rating: number
  featured?: boolean
  available?: boolean
}

export type Review = {
  _id: string
  menuItem: string
  menuItemName: string
  rating: number
  comment: string
  createdAt: string
}

export type Notification = {
  _id: string
  type: string
  title: string
  message: string
  read: boolean
  createdAt: string
}
