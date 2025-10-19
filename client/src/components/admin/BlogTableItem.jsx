import React from "react";
import { assets } from "../../assets/assets";

const BlogTableItem = ({ blog, index }) => {
  const formattedDate = new Date(blog.createdAt).toDateString();

  return (
    <tr className="hover:bg-gray-50 transition-all">
      <td className="px-5 py-4 text-gray-500">{index}</td>
      <td className="px-5 py-4 text-gray-600 truncate max-w-xs">
        {blog.title}
      </td>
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
        <button className="border border-gray-400 text-gray-600 px-3 py-1 rounded-md text-xs hover:bg-gray-100 transition-all">
          {blog.isPublished ? "Unpublish" : "Publish"}
        </button>
        <img
          src={assets.cross_icon}
          alt="delete"
          className="w-5 cursor-pointer hover:scale-110 transition-transform"
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
