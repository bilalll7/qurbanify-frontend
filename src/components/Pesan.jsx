import { useState, useEffect } from "react";
import axios from "axios";

const Pesan = () => {
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [harga, setHarga] = useState(250000);
  const [snapToken, setSnapToken] = useState(null);

  const handleGetToken = () => {
    axios
      .post("http://localhost:8000/api/get-token", {
        nama,
        whatsapp,
        harga,
      })
      .then((res) => {
        setSnapToken(res.data.snapToken);
      })
      .catch((err) => {
        console.error("Gagal ambil snap token:", err);
      });
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", "ISI_CLIENT_KEY_MU");
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleBayar = () => {
    if (!snapToken) return;

    window.snap.pay(snapToken, {
      onSuccess: function (result) {
        // redirect ke halaman React
        window.location.href = `http://localhost:5173/pemesanan?order_id=${result.order_id}`;
      },
      onPending: function (result) {
        // bisa juga handle ini kalau mau
      },
      onError: function (result) {
        alert("Pembayaran gagal.");
      },
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Form Pemesanan</h1>
      <input
        type="text"
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        className="block border mb-2 px-2 py-1"
      />
      <input
        type="text"
        placeholder="WhatsApp"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        className="block border mb-2 px-2 py-1"
      />
      <button
        onClick={handleGetToken}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Buat Pembayaran
      </button>

      {snapToken && (
        <button
          onClick={handleBayar}
          className="ml-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          Bayar Sekarang
        </button>
      )}
    </div>
  );
};

export default Pesan;
