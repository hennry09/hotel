import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)

  await prisma.admin.create({
    data: {
      email: 'hnradepoju@gmail.com',
      password: hashedPassword,
      name: 'Admin User',
    },
  })

  await prisma.room.createMany({
    data: [
      {
        name: 'Deluxe Suite',
        description: 'Spacious suite with ocean view, king-size bed, and private balcony.',
        pricePerNight: 450,
        capacity: 2,
        amenities: ['WiFi', 'Pool', 'Spa', 'Parking', 'Room Service'],
        images: [
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        totalUnits: 5,
        isAvailable: true,
      },
      {
        name: 'Ocean View Room',
        description: 'Wake up to breathtaking ocean views in this elegantly appointed room.',
        pricePerNight: 320,
        capacity: 2,
        amenities: ['WiFi', 'Breakfast', 'Gym', 'Balcony'],
        images: [
          'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        totalUnits: 10,
        isAvailable: true,
      },
      {
        name: 'Family Suite',
        description: 'Perfect for families, featuring multiple bedrooms and a living area.',
        pricePerNight: 580,
        capacity: 4,
        amenities: ['WiFi', 'Pool', 'Breakfast', 'Parking', 'Kitchen', 'Living Room'],
        images: [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        totalUnits: 3,
        isAvailable: true,
      },
      {
        name: 'Garden View Room',
        description: 'Peaceful room overlooking our lush gardens, perfect for relaxation.',
        pricePerNight: 280,
        capacity: 2,
        amenities: ['WiFi', 'Breakfast', 'Garden Access', 'Patio'],
        images: [
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        totalUnits: 8,
        isAvailable: true,
      },
    ],
  })

  await prisma.hotelContent.create({
    data: {
      heroVideoUrl: '',
      galleryImages: [
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      ],
      aboutText: 'Welcome to Grand Horizon Hotel, where luxury meets comfort. Nestled in a prime location, our hotel offers world-class amenities, stunning views, and exceptional service. Whether you are here for business or pleasure, we promise an unforgettable experience.',
      amenitiesList: ['Free WiFi', 'Swimming Pool', 'Spa Services', 'Fitness Center', 'Restaurant', 'Room Service', 'Free Parking', '24/7 Front Desk'],
    },
  })

  console.log('Seed completed successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
