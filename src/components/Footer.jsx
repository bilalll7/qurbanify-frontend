import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-green-700 text-white font-poppins pt-36 pb-10">
      {/* SVG Wave Atas */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          className="w-full h-[120px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#2e7d32"
            fillOpacity="1"
            d="M0,128L48,138.7C96,149,192,171,288,186.7C384,203,480,213,576,213.3C672,213,768,203,864,192C960,181,1056,171,1152,165.3C1248,160,1344,160,1392,160L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* Konten Footer */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Qurbanify</h2>
        <p className="mb-6 text-sm">
          © 2025 Qurbanify. All rights reserved. Designed with ❤️
        </p>

        {/* Menu Navigasi */}
        <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm font-medium">
          {["Home", "Qurban", "Aqiqah", "Blog", "Contact"].map((menu) => (
            <a
              key={menu}
              href={`#${menu.toLowerCase()}`}
              className="hover:underline transition duration-300"
            >
              {menu}
            </a>
          ))}
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center gap-6 text-2xl">
          <a
            href="#"
            className="hover:text-gray-300 transition duration-300"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="hover:text-gray-300 transition duration-300"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="hover:text-gray-300 transition duration-300"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
