import React from "react";

const ContactSection = () => {
  return (
    <div className="py-20 px-6 bg-white font-poppins" id="contact">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-green-700 mb-4">Hubungi Kami</h1>
        <p className="text-green-700 mb-8">
          Jika Anda memiliki pertanyaan atau ingin bekerja sama, jangan ragu
          untuk menghubungi kami.
        </p>

        <form className="space-y-6 text-left max-w-xl mx-auto">
          <div>
            <label className="block text-sm text-green-700 mb-1">Nama</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Nama Anda"
            />
          </div>

          <div>
            <label className="block text-sm text-green-700 mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm text-green-700 mb-1">Pesan</label>
            <textarea
              rows="5"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              placeholder="Tulis pesan Anda di sini..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;
