'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { Room } from '@/types'

interface RoomCardProps {
  id: string
  name: string
  description: string
  pricePerNight: number
  capacity: number
  images: string[]
  amenities: string[]
}

export default function RoomCard({
  id,
  name,
  description,
  pricePerNight,
  capacity,
  images,
}: RoomCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-64 w-full">
        <Image
          src={images[0]}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm text-gray-600">4.9</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-primary-600">${pricePerNight}</span>
            <span className="text-gray-500 text-sm">/night</span>
          </div>
          <div className="text-sm text-gray-500">
            Up to {capacity} guests
          </div>
        </div>

        <Link
          href={`/rooms/${id}`}
          className="block w-full text-center py-2 px-4 border border-primary-600 text-primary-600 rounded-md hover:bg-primary-50 transition-colors font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}
