import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import FeaturedRooms from '@/components/FeaturedRooms'
import GallerySection from '@/components/GallerySection'
import AmenitiesSection from '@/components/AmenitiesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedRooms />
      <GallerySection />
      <AmenitiesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
