import { prisma } from '@/lib/prisma'
import AdminLayout from '@/components/AdminLayout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export const dynamic = 'force-dynamic'

async function getReportData() {
  const today = new Date()
  const thirtyDaysAgo = new Date(today)
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const bookings = await prisma.booking.groupBy({
    by: ['checkIn'],
    where: {
      createdAt: {
        gte: thirtyDaysAgo,
      },
      paymentStatus: 'PAID',
    },
    _count: true,
    _sum: {
      totalPrice: true,
    },
  })

  const chartData = bookings.map((item) => ({
    date: new Date(item.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    bookings: item._count,
    revenue: Number(item._sum.totalPrice || 0),
  }))

  const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0)
  const totalBookings = chartData.reduce((sum, item) => sum + item.bookings, 0)
  const avgBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0

  return {
    chartData,
    totalRevenue,
    totalBookings,
    avgBookingValue,
  }
}

export default async function AdminReportsPage() {
  const reportData = await getReportData()

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600">Analytics and insights for the last 30 days</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600">Total Revenue</p>
          <p className="text-3xl font-bold text-gray-900">${reportData.totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600">Total Bookings</p>
          <p className="text-3xl font-bold text-gray-900">{reportData.totalBookings}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm font-medium text-gray-600">Avg. Booking Value</p>
          <p className="text-3xl font-bold text-gray-900">${reportData.avgBookingValue.toFixed(2)}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Revenue Over Time</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={reportData.chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
              formatter={(value: number) => `$${value.toFixed(2)}`}
              labelStyle={{ color: '#374151' }}
            />
            <Bar dataKey="revenue" fill="#8c6b60" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AdminLayout>
  )
}
