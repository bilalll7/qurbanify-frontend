import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", username: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/register", form);
      Swal.fire({
        icon: "success",
        title: "Registrasi berhasil! Silakan login.",
        showConfirmButton: false,
        timer: 1200,
      });
      // navigate("/");
      // window.location.href = "/login";
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Registrasi gagal. Username mungkin sudah digunakan.",
        text: "Coba ganti username atau password kamu!",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-poppins px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Daftar Akun Baru
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Lengkap
          </label>
          <input
            name="name"
            onChange={handleChange}
            placeholder="Nama Lengkap"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            name="username"
            onChange={handleChange}
            placeholder="Username"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          Daftar
        </button>

        <p className="text-sm text-center mt-4 text-gray-600">
          Sudah punya akun?{" "}
          <a
            href="/login"
            className="text-green-700 font-semibold hover:underline"
          >
            Login di sini
          </a>
        </p>
      </form>
    </div>
  );
}
