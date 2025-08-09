import { useNavigate } from "react-router-dom";

const PesanButton = ({ className = "", onClick }) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleClick = () => {
    if (!token) {
      navigate("/login");
    } else {
      onClick?.(); // panggil props jika ada
    }
  };

  return (
    <button onClick={handleClick} className={`btn ${className}`}>
      Pesan Sekarang
    </button>
  );
};

export default PesanButton;
