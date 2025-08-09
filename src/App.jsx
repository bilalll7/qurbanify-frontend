import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import PembayaranPage from "./pages/PembayaranPage";
import PemesananPage from "./pages/PemesananPage";
import PemesananAqiqahPage from "./pages/PemesananAqiqahPage";
import Pesan from "./components/Pesan";
import DokumentasiPage from "./pages/DokumentasiPage";
import BlogDetail from "./components/BlogDetail";
import BlogSection from "./components/BlogSection";
import PembayaranAqiqahPage from "./pages/PembayaranAqiqahPage";
import AlamatPage from "./pages/AlamatPage";
import TambahAlamatPage from "./pages/TambahAlamatPage";
import EditAlamatPage from "./pages/EditAlamatPage";
import TrackingAqiqahPage from "./pages/TrackingAqiqahPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pembayaran" element={<PembayaranPage />} />
      <Route path="/pembayaran-aqiqah" element={<PembayaranAqiqahPage />} />
      <Route path="/pesan" element={<Pesan />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/pesanan" element={<PemesananPage />} />
      <Route path="/pesanan-aqiqah" element={<PemesananAqiqahPage />} />
      <Route path="/dokumentasi" element={<DokumentasiPage />} />
      <Route path="/blog" element={<BlogSection />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      <Route path="/alamat" element={<AlamatPage />} />
      <Route path="/tambah-alamat" element={<TambahAlamatPage />} />
      <Route path="/edit-alamat/:id" element={<EditAlamatPage />} />
      <Route
        path="/tracking-aqiqah/:pemesananId"
        element={<TrackingAqiqahPage />}
      />
    </Routes>
  );
}

export default App;
