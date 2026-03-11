import { useState, useEffect } from "react";
import BackAxios from "../api/axios";

export default function useBestsellers() {
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBestsellers = async () => {
      try {
        setLoading(true);
        const response = await BackAxios.get("/api/products/bestsellers");
        setBestsellers(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching bestsellers:", err);
        setError("Failed to load bestsellers");
      } finally {
        setLoading(false);
      }
    };

    fetchBestsellers();
  }, []);

  return { bestsellers, loading, error };
}
