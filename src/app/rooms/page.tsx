import RoomCard from '@/components/RoomCard'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function RoomsPage({
  searchParams,
}: {
  searchParams: { checkIn?: string; checkOut?: string; guests?: string }
}) {
  const rooms = await prisma.room.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: 'desc' },
  })

  const { checkIn, checkOut, guests } = searchParams

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Our Rooms</h1>
          <p className="text-lg text-gray-600">Choose the perfect accommodation for your stay</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {rooms.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No rooms available at the moment. Please check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <RoomCard
                key={room.id}
                id={room.id}
                name={room.name}
                description={room.description}
                pricePerNight={Number(room.pricePerNight)}
                capacity={room.capacity}
                images={room.images}
                amenities={room.amenities}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
