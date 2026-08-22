import { prisma } from '@/lib/prisma'
import AdminLayout from '@/components/AdminLayout'
import Link from 'next/link'
import { ArrowLeft, XCircle, CheckCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function getBooking(id: string) {
  return await prisma.booking.findUnique({
    where: { id },
    include: { room: true },
  })
}

async function cancelBooking(id: string) {
  'use server'
  await prisma.booking.update({
    where: { id },
    data: { status: 'CANCELLED' },
  })
}

export default async function AdminBookingDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const booking = await getBooking(params.id)

  if (!booking) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Booking Not Found</h1>
          <Link href="/admin/bookings" className="text-primary-600 hover:text-primary-700">
            Back to Bookings
          </Link>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <Link href="/admin/bookings" className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Bookings
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Booking Details</h1>
        <p className="text-gray-600">Booking #{booking.id.slice(-8).toUpperCase()}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Guest Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="text-sm font-medium text-gray-900">{booking.guestName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">{booking.guestEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-900">{booking.guestPhone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Number of Guests</p>
                <p className="text-sm font-medium text-gray-900">{booking.guests}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Room</p>
                <p className="text-sm font-medium text-gray-900">{booking.room?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Check-in</p>
                <p className="text-sm font-medium text-gray-900">{new Date(booking.checkIn).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Check-out</p>
                <p className="text-sm font-medium text-gray-900">{new Date(booking.checkOut).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Price</p>
                <p className="text-sm font-medium text-gray-900">${Number(booking.totalPrice).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Status</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Booking Status</p>
                <span className={`inline-block mt-1 px-3 py-1 text-sm font-medium rounded-full ${
                  booking.status === 'CONFIRMED'
                    ? 'bg-green-100 text-green-800'
                    : booking.status === 'PENDING'
                    ? 'bg-yellow-100 text-yellow-800'
                    : booking.status === 'CANCELLED'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {booking.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Status</p>
                <span className={`inline-block mt-1 px-3 py-1 text-sm font-medium rounded-full ${
                  booking.paymentStatus === 'PAID'
                    ? 'bg-green-100 text-green-800'
                    : booking.paymentStatus === 'REFUNDED'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {booking.paymentStatus}
                </span>
              </div>
              {booking.stripePaymentId && (
                <div>
                  <p className="text-sm text-gray-500">Stripe Payment ID</p>
                  <p className="text-sm font-mono text-gray-900">{booking.stripePaymentId}</p>
                </div>
              )}
            </div>
          </div>

          {booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED' && (
            <form action={cancelBooking.bind(null, booking.id)} className="mt-6">
              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                <XCircle className="h-5 w-5" />
                <span>Cancel Booking</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
