import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => setBlog(data.data))
      .catch((err) => console.error("Gagal fetch detail blog:", err));
  }, [id]);

  if (!blog) return <Spinner />;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 font-poppins">
      {/* Tombol Kembali */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center text-coklat hover:underline"
      >
        ← Kembali
      </button>

      {/* Gambar besar */}
      <div className="w-full h-80 md:h-[400px] overflow-hidden rounded-2xl shadow mb-6 bg-white flex justify-center items-center">
        <img
          src={blog.gambar}
          alt={blog.judul}
          className="object-contain w-full h-full"
        />
      </div>

      {/* Judul */}
      <h1 className="text-3xl font-bold text-coklat mb-2">{blog.judul}</h1>

      {/* Kutipan */}
      <p className="italic text-gray-500 mb-6">{blog.kutipan}</p>

      {/* Konten HTML */}
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.konten }}
      />
    </div>
  );
};

export default BlogDetail;
