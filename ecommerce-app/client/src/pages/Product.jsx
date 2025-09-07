import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function Product() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const token = localStorage.getItem("token");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (category) query.append("category", category);
      if (minPrice) query.append("minPrice", minPrice);
      if (maxPrice) query.append("maxPrice", maxPrice);

      const res = await axios.get(`/item?${query.toString()}`);
      if (res.data.success) setItems(res.data.data || []);
      else setItems([]);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addToCart = async (itemId) => {
    if (!token) return alert("Please login first!");
    try {
      const res = await axios.post(
        "/cart/add",
        { itemId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) alert("Item added to cart ");
      else alert("Failed to add item to cart");
    } catch (err) {
      console.error(err);
      alert("Error adding item to cart");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Products</h2>

      <div className="mb-6 flex gap-4 flex-wrap justify-center">
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border p-2"
        />
        <button
          onClick={fetchItems}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Filter
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-center mt-10">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
              <p className="text-gray-600 mb-2">Category: {item.category}</p>
              <p className="text-blue-600 font-bold mb-4">₹{item.price}</p>
              <button
                onClick={() => addToCart(item._id)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
