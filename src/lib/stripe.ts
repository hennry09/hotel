import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export const calculateBookingTotal = (
  pricePerNight: number,
  checkIn: Date,
  checkOut: Date
): number => {
  const nights = Math.ceil(
    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
  )
  return pricePerNight * nights
}
