'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function ConfirmationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [bookingId, setBookingId] = useState<string | null>(null)

  useEffect(() => {
    const id = searchParams.get('bookingId')
    if (id) {
      setBookingId(id)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-lg text-gray-600 mb-6">
            Thank you for your booking. A confirmation email has been sent to your email address.
          </p>

          {bookingId && (
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <p className="text-sm text-gray-600 mb-2">Booking Reference</p>
              <p className="text-2xl font-mono font-bold text-gray-900">
                #{bookingId.slice(-8).toUpperCase()}
              </p>
            </div>
          )}

          <div className="space-y-4">
            <p className="text-gray-600">
              Please save your booking reference above for future correspondence. If you have any questions,
              feel free to contact us.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
              >
                Return to Home
              </Link>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary-600 text-base font-medium rounded-md text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Book Another Room
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
