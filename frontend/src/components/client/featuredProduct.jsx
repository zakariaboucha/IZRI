import React from "react";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

const products = [
  { id: 1, name: "RayBan Classic", price: "120 MAD", image: "product1.jpg" },
  { id: 2, name: "Oakley Sport", price: "150 MAD", image: "product2.jpg" },
  { id: 3, name: "Gucci Fashion", price: "200 MAD", image: "product3.jpg" },
  { id: 4, name: "Prada Modern", price: "180 MAD", image: "product4.jpg" },
];

const FeaturedProducts = () => {
  const { addToCart } = useCart();

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product, 1);
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Featured Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded mb-2"
            />
            <h3 className="text-gray-900 font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-700">{product.price}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;