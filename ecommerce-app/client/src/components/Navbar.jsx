import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md fixed w-full top-0 z-50">
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
        MyShop
      </h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:text-gray-200 transition">Home</Link>
        <Link to="/products" className="hover:text-gray-200 transition">Products</Link>
        <Link to="/cart" className="hover:text-gray-200 transition">Cart</Link>
        {!token ? (
          <>
            <Link to="/login" className="hover:text-gray-200 transition">Login</Link>
            <Link to="/signup" className="hover:text-gray-200 transition">Signup</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
