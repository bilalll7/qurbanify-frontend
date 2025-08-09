import { Link as ScrollLink } from "react-scroll"; // untuk scroll ke bagian dalam halaman
import { Link as RouterLink, useNavigate } from "react-router-dom"; // untuk navigasi antar halaman

import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/img/logo.jpg";
import React, { useState, useEffect, useRef } from "react";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const handleLoginClick = () => navigate("/login");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-green-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-8 h-8 rounded-full" />
          <span className="text-white text-xl font-poppins font-semibold">
            Qurbanify
          </span>
        </div>

        {/* Menu (desktop) */}
        <nav className="hidden md:flex gap-6 font-poppins font-semibold">
          {["qurban", "aqiqah", "blog", "contact"].map((section) => (
            <ScrollLink
              key={section}
              to={section}
              smooth={true}
              duration={500}
              className="cursor-pointer hover:underline"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </ScrollLink>
          ))}
        </nav>

        {/* Right side (desktop) */}
        <div className="hidden md:block relative" ref={profileRef}>
          {user ? (
            <div>
              <button
                onClick={toggleProfile}
                className="bg-white text-green-600 px-5 py-2 rounded-xl font-poppins font-semibold hover:bg-gray-100 transition"
              >
                {user.name.split(" ")[0]}
              </button>

              <div
                className={`absolute right-0 mt-2 bg-white text-green-700 w-56 rounded-lg shadow-lg p-4 z-50 transition-all duration-200 ${
                  profileOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <p className="text-sm font-semibold mb-1">{user.name}</p>
                <p className="text-xs text-gray-500 mb-3">@{user.username}</p>
                <RouterLink
                  to="/pesanan"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Lihat Pesanan Qurban
                </RouterLink>
                <RouterLink
                  to="/pesanan-aqiqah"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Lihat Pesanan Aqiqah
                </RouterLink>
                <RouterLink
                  to="/alamat"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Alamat
                </RouterLink>

                <RouterLink
                  to="/dokumentasi"
                  onClick={() => setProfileOpen(false)} // yang bener: setProfileOpen, bukan setIsDropdownOpen
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Dokumentasi & Sertifikat
                </RouterLink>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 text-red-600 font-medium"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleLoginClick}
              className="bg-white text-green-600 px-5 py-2 rounded-xl font-poppins font-semibold hover:bg-gray-100 transition"
            >
              Masuk
            </button>
          )}
        </div>

        {/* Hamburger (mobile) */}
        <div className="md:hidden z-50">
          <button onClick={toggleMenu}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-700 text-white px-6 pb-4 pt-2 space-y-4 font-poppins">
          {["qurban", "aqiqah", "blog", "contact"].map((section) => (
            <ScrollLink
              key={section}
              to={section}
              smooth={true}
              duration={500}
              className="block cursor-pointer hover:underline"
              onClick={() => setMenuOpen(false)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </ScrollLink>
          ))}
          {user ? (
            <>
              <div className="border-t border-white pt-3 text-sm">
                <p>{user.name}</p>
                <p className="text-xs text-gray-300">@{user.username}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-white text-green-600 py-2 mt-2 rounded-xl font-semibold hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={handleLoginClick}
              className="w-full bg-white text-green-600 py-2 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Masuk
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
