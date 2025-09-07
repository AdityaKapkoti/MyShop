export default function ItemCard({ item }) {
  const handleAddToCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        return;
      }

      await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ itemId: item._id, quantity: 1 }),
      });

      alert("Item added to cart ");
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center hover:shadow-xl transition">
      <img
        src="https://via.placeholder.com/150"
        alt={item.name}
        className="rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="text-gray-600">₹{item.price}</p>
      <p className="text-sm text-gray-500">{item.category}</p>
      <button
        onClick={handleAddToCart}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
