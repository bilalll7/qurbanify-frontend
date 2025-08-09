import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditAlamatPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [provinsiList, setProvinsiList] = useState([]);
  const [kotaList, setKotaList] = useState([]);
  const [kecamatanList, setKecamatanList] = useState([]);

  const [form, setForm] = useState({
    provinsi: "",
    kota: "",
    kecamatan: "",
    nama_jalan: "",
    detail_lain: "",
  });

  // Fetch data alamat yang akan diedit
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get(`http://localhost:8000/api/alamat/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setForm(res.data))
      .catch((err) => console.error("Gagal ambil data alamat:", err));
  }, [id]);

  // Fetch provinsi
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/wilayah/provinsi")
      .then((res) => setProvinsiList(res.data));
  }, []);

  // Fetch kota berdasarkan provinsi
  useEffect(() => {
    const selected = provinsiList.find((p) => p.name === form.provinsi);
    if (selected) {
      axios
        .get(`http://localhost:8000/api/wilayah/kota/${selected.id}`)
        .then((res) => setKotaList(res.data));
    }
  }, [form.provinsi, provinsiList]);

  // Fetch kecamatan berdasarkan kota
  useEffect(() => {
    const selected = kotaList.find((k) => k.name === form.kota);
    if (selected) {
      axios
        .get(`http://localhost:8000/api/wilayah/kecamatan/${selected.id}`)
        .then((res) => setKecamatanList(res.data));
    }
  }, [form.kota, kotaList]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:8000/api/alamat/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Alamat berhasil diperbarui!");
      navigate("/alamat");
    } catch (error) {
      console.error("Gagal update alamat:", error);
      alert("Gagal update alamat");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 font-poppins">
      <h2 className="text-2xl font-bold mb-6 text-coklat">Edit Alamat</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Provinsi</label>
          <select
            name="provinsi"
            value={form.provinsi}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Pilih Provinsi</option>
            {provinsiList.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Kota/Kabupaten</label>
          <select
            name="kota"
            value={form.kota}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {kotaList.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Kecamatan</label>
          <select
            name="kecamatan"
            value={form.kecamatan}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Pilih Kecamatan</option>
            {kecamatanList.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Nama Jalan</label>
          <input
            type="text"
            name="nama_jalan"
            value={form.nama_jalan}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Detail Lain</label>
          <input
            type="text"
            name="detail_lain"
            value={form.detail_lain}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Update Alamat
        </button>
      </form>
    </div>
  );
}
