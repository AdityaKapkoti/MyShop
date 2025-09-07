import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 mb-6 animate-bounce">
        Welcome to MyShop
      </h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl">
        Your one-stop shop for amazing products! Explore the latest deals and add your favorites to the cart.
      </p>
      <button
        onClick={() => navigate("/products")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg transition transform hover:scale-105"
      >
        Shop Now
      </button>
    </div>
  );
}
