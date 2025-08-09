import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BlogSection = () => {
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/blogs")
      .then((res) => res.json())
      .then((data) => setBlogPosts(data))
      .catch((err) => console.error("Gagal fetch blog:", err));
  }, []);

  return (
    <section id="blog" className="py-16 px-4 bg-gray-100 font-poppins">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-coklat mb-4">
          Artikel & Blog
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Baca informasi menarik seputar qurban, aqiqah, dan panduan ibadah
          lainnya.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition relative"
            >
              {/* Gambar seperti Qurban */}
              <div className="w-full h-32 flex justify-center items-center overflow-hidden rounded-xl mb-4 bg-white">
                <img
                  src={post.gambar}
                  alt={`Gambar ${post.judul}`}
                  className="object-contain h-full transition duration-300 hover:scale-105"
                />
              </div>

              {/* Konten blog */}
              <div className="flex flex-col justify-between h-[140px]">
                <div>
                  <h3 className="text-base font-semibold text-coklat mb-1 line-clamp-2">
                    {post.judul}
                  </h3>
                  <p className="text-sm text-gray-700 line-clamp-2">
                    {post.kutipan}
                  </p>
                </div>
                <Link
                  to={`/blog/${post.id}`}
                  className="mt-2 text-sm text-coklat font-medium hover:underline"
                >
                  Baca Selengkapnya →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
