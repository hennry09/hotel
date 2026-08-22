import Image from 'next/image'
import { notFound } from 'next/navigation'
import BookingForm from '@/components/BookingForm'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function RoomDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const room = await prisma.room.findUnique({
    where: { id: params.id },
  })

  if (!room || !room.isAvailable) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{room.name}</h1>
          <p className="text-lg text-gray-600">${room.pricePerNight} per night • Up to {room.capacity} guests</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="relative h-96 w-full">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Room</h2>
              <p className="text-gray-700 leading-relaxed">{room.description}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {room.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full" />
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingForm
                roomId={room.id}
                pricePerNight={Number(room.pricePerNight)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
