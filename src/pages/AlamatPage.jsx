import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AlamatPage() {
  const [alamatList, setAlamatList] = useState([]);
  const navigate = useNavigate();

  const fetchAlamat = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8000/api/alamat", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAlamatList(response.data);
    } catch (error) {
      console.error("Gagal mengambil data alamat:", error);
    }
  };

  useEffect(() => {
    fetchAlamat();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus alamat ini?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8000/api/alamat/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Refresh list setelah delete
      fetchAlamat();
    } catch (error) {
      console.error("Gagal menghapus alamat:", error);
      alert("Terjadi kesalahan saat menghapus alamat.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 font-poppins">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-coklat">Daftar Alamat</h1>
        <div className="space-x-2">
          <Link
            to="/"
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
          >
            Kembali ke Beranda
          </Link>
          <Link
            to="/tambah-alamat"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Tambah Alamat Baru
          </Link>
        </div>
      </div>

      {alamatList.length === 0 ? (
        <p className="text-gray-500">Belum ada alamat.</p>
      ) : (
        <ul className="space-y-4">
          {alamatList.map((alamat) => (
            <li
              key={alamat.id}
              className="bg-white p-4 shadow rounded-lg border"
            >
              <div className="mb-2">
                <p className="font-medium text-gray-800">
                  {alamat.nama_jalan}, {alamat.kecamatan}, {alamat.kota},{" "}
                  {alamat.provinsi}
                </p>
                {alamat.detail_lain && (
                  <p className="text-sm text-gray-500">{alamat.detail_lain}</p>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate(`/edit-alamat/${alamat.id}`)}
                  className="text-sm bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(alamat.id)}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
