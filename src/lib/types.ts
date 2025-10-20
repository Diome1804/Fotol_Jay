export type UserRole = "STANDARD" | "VIP" | "MODERATOR" | "ADMIN"

export type ProductStatus = "PENDING" | "APPROVED" | "REJECTED" | "DELETED"

export type NotificationType = "REPUBLISH" | "APPROVAL" | "REJECTION"

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: UserRole
  googleId?: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  title: string
  description: string
  category: string
  price: number
  images: string[]
  status: ProductStatus
  userId: string
  user?: User
  location?: string
  condition?: 'NEW' | 'LIKE_NEW' | 'VERY_GOOD' | 'GOOD' | 'FAIR'
  city?: string
  negotiablePrice?: boolean
  deliveryType?: 'HAND_DELIVERY' | 'SHIPPING_AVAILABLE' | 'PICKUP_ONLY'
  shippingCost?: number
  contactPhone?: string
  availability?: string
  preferredContact?: 'CALL' | 'WHATSAPP' | 'MESSAGE'
  brand?: string
  model?: string
  specifications?: Record<string, any>
  warranty?: string
  returnAccepted?: boolean
  tags?: string[]
  availableFrom?: string
  createdAt: string
  updatedAt: string
  deletedAt?: string
  views: number
}

export interface Notification {
  id: number
  userId: number
  message: string
  type: NotificationType
  read: boolean
  createdAt: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}
