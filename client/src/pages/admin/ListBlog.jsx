import React, { useEffect, useState } from "react";
import { blog_data } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ListBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const {axios} = useAppContext()

  const fetchBlogs = async () => {
    try {

      const { data } = await axios.get('/api/admin/blogs')
      
      if (data.success) {
        setBlogs(data.blogs)
      } else {
        toast.error(data.message)
      }
      
    } catch (error) {
       toast.error(error.message)
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="flex-1 bg-[#f8faff] min-h-screen px-5 sm:px-10 py-8">
      {/* HEADER */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">All blogs</h1>

      {/* TABLE WRAPPER */}
      <div className="bg-white rounded-2xl shadow-sm  overflow-hidden">
        <div
          className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-100 scrollbar-track-gray-100"
          style={{ maxHeight: "70vh" }}
        >
          <table className="min-w-full text-sm text-gray-400 border-collapse">
            <thead className="bg-gray-100 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-300">
              <tr>
                <th className="px-5 py-3 text-left font-medium">#</th>
                <th className="px-5 py-3 text-left font-medium">Blog Title</th>
                <th className="px-5 py-3 text-left font-medium">Date</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              {blogs.length > 0 ? (
                blogs.map((blog, index) => (
                  <BlogTableItem
                    key={blog._id}
                    blog={blog}
                    index={index + 1}
                    fetchBlogs={fetchBlogs}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-8 text-center text-gray-400"
                  >
                    No blogs available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ListBlog;
