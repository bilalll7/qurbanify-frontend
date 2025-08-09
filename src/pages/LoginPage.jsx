import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Ambil token CSRF dulu
      await axios.get("http://localhost:8000/sanctum/csrf-cookie", {
        withCredentials: true, // WAJIB
      });

      // Baru kirim login POST dengan credentials
      const res = await axios.post("http://localhost:8000/api/login", form, {
        withCredentials: true, // WAJIB JUGA
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (onLogin) onLogin(res.data.user);
      Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        showConfirmButton: false,
        timer: 1200,
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: "Cek kembali username atau password kamu!",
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
          Masuk ke Akun Anda
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            name="username"
            onChange={handleChange}
            placeholder="Masukkan username"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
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
            placeholder="Masukkan password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4 text-gray-600">
          Belum punya akun?{" "}
          <a
            href="/register"
            className="text-green-700 font-semibold hover:underline"
          >
            Daftar sekarang
          </a>
        </p>
      </form>
    </div>
  );
}
