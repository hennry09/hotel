'use client'

import Link from 'next/link'
import RoomCard from '@/components/RoomCard'

export default function FeaturedRooms() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Rooms
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated selection of luxurious accommodations designed for your comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <RoomCard
            id="1"
            name="Deluxe Suite"
            description="Spacious suite with ocean view, king-size bed, and private balcony."
            pricePerNight={450}
            capacity={2}
            images={['https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']}
            amenities={['wifi', 'pool', 'spa', 'parking']}
          />
          <RoomCard
            id="2"
            name="Ocean View Room"
            description="Wake up to breathtaking ocean views in this elegantly appointed room."
            pricePerNight={320}
            capacity={2}
            images={['https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']}
            amenities={['wifi', 'breakfast', 'gym']}
          />
          <RoomCard
            id="3"
            name="Family Suite"
            description="Perfect for families, featuring multiple bedrooms and a living area."
            pricePerNight={580}
            capacity={4}
            images={['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80']}
            amenities={['wifi', 'pool', 'breakfast', 'parking']}
          />
        </div>

        <div className="text-center mt-12">
          <Link
            href="/rooms"
            className="inline-flex items-center justify-center px-8 py-3 border border-primary-600 text-base font-medium rounded-md text-primary-600 hover:bg-primary-50 transition-colors"
          >
            View All Rooms
          </Link>
        </div>
      </div>
    </section>
  )
}
