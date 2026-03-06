import { useState, useEffect } from "react";
import productService from "../services/productService";

export default function useProducts(searchTerm, currentPage) {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll(currentPage, searchTerm);
      setProducts(res.data.data);
      setPagination(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, currentPage]);

  return { products, pagination, loading, fetchProducts };
}