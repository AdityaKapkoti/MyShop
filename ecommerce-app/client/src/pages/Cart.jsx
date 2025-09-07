import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");

  const fetchCart = async () => {
    try {
      const res = await axios.get("/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data.cart);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch cart");
    }
  };

  const removeItem = async (itemId) => {
    try {
      await axios.post(
        "/cart/remove",
        { itemId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCart();
    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
  };

  useEffect(() => {
    if (token) fetchCart();
  }, []);

  if (!token) return <p className="text-center mt-10">Please login to see cart</p>;
  if (cartItems.length === 0) return <p className="text-center mt-10">Cart is empty</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cartItems.map(({ item, quantity }) => (
          <div key={item._id} className="border rounded-lg p-4 shadow">
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {quantity}</p>
            <button
              onClick={() => removeItem(item._id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded mt-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
