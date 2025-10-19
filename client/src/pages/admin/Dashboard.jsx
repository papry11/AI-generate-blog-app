import React, { useEffect, useState } from 'react'
import { assets, dashboard_data } from '../../assets/assets'
import BlogTableItem from '../../components/admin/BlogTableItem'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: []
  })

  const fetchDashboard = async () => {
    // In production, this will come from backend API
    setDashboardData(dashboard_data)
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  return (
    <div className='flex-1 p-5 md:p-10 bg-[#f8faff]'>
      {/* Header Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        <div className='bg-white shadow-sm rounded-2xl p-6 flex items-center gap-4'>
          <img src={assets.dashboard_icon_1} alt="blogs" className='w-10 h-10' />
          <div>
            <p className='text-3xl font-semibold text-gray-700'>{dashboardData.blogs}</p>
            <p className='text-gray-400 text-sm'>Blogs</p>
          </div>
        </div>

        <div className='bg-white shadow-sm rounded-2xl p-6 flex items-center gap-4'>
          <img src={assets.dashboard_icon_2} alt="comments" className='w-10 h-10' />
          <div>
            <p className='text-3xl font-semibold text-gray-700'>{dashboardData.comments}</p>
            <p className='text-gray-400 text-sm'>Comments</p>
          </div>
        </div>

        <div className='bg-white shadow-sm rounded-2xl p-6 flex items-center gap-4'>
          <img src={assets.dashboard_icon_3} alt="drafts" className='w-10 h-10' />
          <div>
            <p className='text-3xl font-semibold text-gray-700'>{dashboardData.drafts}</p>
            <p className='text-gray-400 text-sm'>Drafts</p>
          </div>
        </div>
      </div>

      {/* Latest Blogs Section */}
      <div className='flex items-center gap-3 mt-10 mb-4 text-gray-700'>
        <img src={assets.dashboard_icon_4} alt="latest" className='w-6 h-6' />
        <h2 className='text-lg font-semibold'>Latest Blogs</h2>
      </div>

      <div className='overflow-x-auto bg-white rounded-2xl shadow'>
        <table className='min-w-full text-sm text-gray-600'>
          <thead className='bg-gray-100 text-gray-500 uppercase text-xs'>
            <tr>
              <th className="px-5 py-4 text-left whitespace-nowrap font-medium">#</th>
              <th className="px-5 py-4 text-left whitespace-nowrap font-medium">Blog Title</th>
              <th className="px-5 py-4 text-left whitespace-nowrap font-medium hidden sm:table-cell">
                Date
              </th>
              <th className="px-5 py-4 text-left whitespace-nowrap font-medium hidden sm:table-cell">
                Status
              </th>
              <th className="px-5 py-4 text-left whitespace-nowrap font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dashboardData.recentBlogs.map((blog, index) => (
              <BlogTableItem
                key={blog._id}
                blog={blog}
                index={index + 1}
                fetchBlogs={fetchDashboard}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
