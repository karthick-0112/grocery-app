import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth(); // ✅ single source of truth
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();              // ✅ triggers re-render everywhere
    navigate("/login");
  };

  return (
    <nav className="bg-green-600 text-white px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        MyDailyBasket🛒
      </Link>

      {/* Links */}
      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/product">Products</Link>
        <Link to="/cart">Cart</Link>

        {/* ✅ Conditional Rendering */}
        {user ? (
          <div className="flex items-center gap-4">
            <div className="bg-white text-green-600 px-4 py-1 rounded-full font-semibold shadow-sm hover:shadow-black">
              👤 {user.name}
            </div>

            <button
              onClick={handleLogout}
              className="bg-white text-green-600 px-3 py-1 rounded font-semibold hover:shadow-black"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
