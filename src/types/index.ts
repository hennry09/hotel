export interface Room {
  id: string
  name: string
  description: string
  pricePerNight: number
  capacity: number
  amenities: string[]
  images: string[]
  totalUnits: number
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Booking {
  id: string
  roomId: string
  room: Room
  guestName: string
  guestEmail: string
  guestPhone: string
  checkIn: Date
  checkOut: Date
  guests: number
  totalPrice: number
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED'
  paymentStatus: 'UNPAID' | 'PAID' | 'REFUNDED'
  stripePaymentId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Admin {
  id: string
  email: string
  name: string
  role: string
}

export interface HotelContent {
  id: string
  heroVideoUrl?: string
  galleryImages: string[]
  aboutText: string
  amenitiesList: string[]
  createdAt: Date
  updatedAt: Date
}

export interface BookingFormData {
  checkIn: string
  checkOut: string
  guests: number
  guestName: string
  guestEmail: string
  guestPhone: string
}
