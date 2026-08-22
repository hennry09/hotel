'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Calendar,
  CreditCard,
  Hotel,
  Image,
  BarChart3,
  LogOut,
} from 'lucide-react'
import { signOut } from 'next-auth/react'

export default function AdminSidebar() {
  const pathname = usePathname()

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
    { href: '/admin/transactions', label: 'Transactions', icon: CreditCard },
    { href: '/admin/rooms', label: 'Rooms', icon: Hotel },
    { href: '/admin/content', label: 'Content', icon: Image },
    { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  ]

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center space-x-2">
          <h2 className="text-xl font-bold">Admin Panel</h2>
        </Link>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-6 py-3 transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-0 w-64 p-6">
        <button
          onClick={() => signOut()}
          className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}
