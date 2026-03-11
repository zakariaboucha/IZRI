import { useState, useEffect } from "react";
import BackAxios from "../api/axios";
import { getImageUrl } from "../api/utils";

export default function useFeaturedProducts() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const response = await BackAxios.get("/api/products/featured");
        const products = response.data.map(product => ({
          ...product,
          image: getImageUrl(product.image)
        }));
        setFeaturedProducts(products);
        setError(null);
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError("Failed to load featured products");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return { featuredProducts, loading, error };
}
