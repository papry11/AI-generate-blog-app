import React from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const BlogTableItem = ({ blog, index, fetchBlogs }) => {
  const formattedDate = new Date(blog.createdAt).toDateString();
  const { axios } = useAppContext();

  // 🗑️ Delete a blog
  const deleteBlog = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (!confirmDelete) return;

    try {
      const { data } = await axios.post("/api/blog/delete", { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs(); // refresh list
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 🔁 Toggle publish status
  const togglePublish = async () => {
    try {
      const { data } = await axios.post("/api/blog/toggle-publish", { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <tr className="hover:bg-gray-50 transition-all">
      <td className="px-5 py-4 text-gray-500">{index}</td>
      <td className="px-5 py-4 text-gray-600 truncate max-w-xs">{blog.title}</td>
      <td className="px-5 py-4 text-gray-400">{formattedDate}</td>
      <td className="px-5 py-4">
        <span
          className={`font-medium ${
            blog.isPublished ? "text-green-600" : "text-orange-500"
          }`}
        >
          {blog.isPublished ? "Published" : "Unpublished"}
        </span>
      </td>
      <td className="px-5 py-4 flex items-center gap-3">
        {/* Publish/Unpublish Button */}
        <button
          onClick={togglePublish}
          className="border border-gray-400 text-gray-600 px-3 py-1 rounded-md text-xs hover:bg-gray-100 transition-all"
        >
          {blog.isPublished ? "Unpublish" : "Publish"}
        </button>

        {/* Delete Button */}
        <img
          src={assets.cross_icon}
          alt="delete"
          onClick={deleteBlog}
          className="w-5 cursor-pointer hover:scale-110 transition-transform"
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
