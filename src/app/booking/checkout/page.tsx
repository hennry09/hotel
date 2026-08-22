import { prisma } from '@/lib/prisma'
import StripePayment from '@/components/StripePayment'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: { bookingId: string }
}) {
  const { bookingId } = searchParams

  if (!bookingId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Booking Request</h1>
          <p className="text-gray-600 mb-4">Please complete the booking form first.</p>
          <a href="/rooms" className="text-primary-600 hover:text-primary-700 font-medium">
            Browse Rooms
          </a>
        </div>
      </div>
    )
  }

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { room: true },
  })

  if (!booking) {
    notFound()
  }

  const checkInDate = new Date(booking.checkIn)
  const checkOutDate = new Date(booking.checkOut)
  const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
  const total = Number(booking.totalPrice)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-lg text-gray-600">Complete your booking</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Room Details</h2>
              <div className="flex space-x-4 mb-4">
                <img
                  src={booking.room?.images[0]}
                  alt={booking.room?.name}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{booking.room?.name}</h3>
                  <p className="text-gray-600 text-sm">{booking.room?.description}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Guest Information</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {booking.guestName}</p>
                <p><span className="font-medium">Email:</span> {booking.guestEmail}</p>
                <p><span className="font-medium">Phone:</span> {booking.guestPhone}</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-in</span>
                  <span className="text-gray-900">{checkInDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Check-out</span>
                  <span className="text-gray-900">{checkOutDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Nights</span>
                  <span className="text-gray-900">{nights}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Guests</span>
                  <span className="text-gray-900">{booking.guests}</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-primary-600">${total}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment</h2>
              <p className="text-gray-600 mb-6">
                You will be redirected to Stripe to complete your payment securely.
              </p>
              <StripePayment bookingId={booking.id} amount={total} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
