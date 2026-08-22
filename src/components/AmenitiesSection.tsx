'use client'

import { Wifi, Utensils, Dumbbell, Car, Coffee, Waves, Sparkles, ShieldCheck } from 'lucide-react'

const amenities = [
  { icon: Wifi, label: 'Free WiFi', description: 'High-speed internet throughout the hotel' },
  { icon: Utensils, label: 'Restaurant', description: 'Fine dining with international cuisine' },
  { icon: Dumbbell, label: 'Fitness Center', description: 'State-of-the-art gym equipment' },
  { icon: Car, label: 'Free Parking', description: 'Secure on-site parking available' },
  { icon: Coffee, label: 'Breakfast', description: 'Complimentary breakfast buffet' },
  { icon: Waves, label: 'Swimming Pool', description: 'Infinity pool with ocean views' },
  { icon: Sparkles, label: 'Spa Services', description: 'Luxurious spa treatments' },
  { icon: ShieldCheck, label: '24/7 Security', description: 'Round-the-clock security for your safety' },
]

export default function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Hotel Amenities
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enjoy our wide range of amenities designed to make your stay exceptional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity) => (
            <div
              key={amenity.label}
              className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <amenity.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {amenity.label}
              </h3>
              <p className="text-gray-600 text-sm">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
