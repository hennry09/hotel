import { prisma } from '@/lib/prisma'
import AdminLayout from '@/components/AdminLayout'

export const dynamic = 'force-dynamic'

export default async function AdminContentPage() {
  const content = await prisma.hotelContent.findFirst()

  if (!content) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Content Found</h1>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Content Management</h1>
        <p className="text-gray-600">Update homepage content and media</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hero Video URL
            </label>
            <input
              type="text"
              defaultValue={content.heroVideoUrl || ''}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="https://example.com/hero-video.mp4"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              About Text
            </label>
            <textarea
              rows={5}
              defaultValue={content.aboutText}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gallery Images (one URL per line)
            </label>
            <textarea
              rows={5}
              defaultValue={content.galleryImages.join('\n')}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amenities List (one per line)
            </label>
            <textarea
              rows={5}
              defaultValue={content.amenitiesList.join('\n')}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium"
          >
            Save Changes
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}
