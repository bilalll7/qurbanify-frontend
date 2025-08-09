import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import QurbanSection from "../components/QurbanSection";
import AqiqahSection from "../components/AqiqahSection";
import BlogSection from "../components/BlogSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import SpinnerHijau from "../components/SpinnerHijau"; // <--- Tambahkan ini

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi loading fetch data, bisa disesuaikan
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 1200); // 1.2 detik

    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <SpinnerHijau />;

  return (
    <div>
      <Navbar />
      <HeroSection />
      <QurbanSection />
      <AqiqahSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
