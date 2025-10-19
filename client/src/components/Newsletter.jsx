import React from "react";

const Newsletter = () => {
  return (
    <section className="w-full bg-white py-16 px-6 flex flex-col items-center text-center">
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-700 mb-3">
        Never Miss a Blog!
      </h1>
      <p className="text-gray-600 text-base md:text-lg mb-8 max-w-xl">
        Subscribe to get the latest blog, new tech, and exclusive news.
      </p>

      <form className="w-full max-w-xl flex flex-col sm:flex-row items-center shadow-md rounded-lg overflow-hidden border border-gray-200">
        <input
          type="email"
          placeholder="Enter your email id"
          required
          className="flex-1 w-full px-4 py-3 text-gray-700 focus:outline-none"
        />
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-semibold hover:bg-indigo-600 transition-all duration-300"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
