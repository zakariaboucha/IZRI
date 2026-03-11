import { useState, useEffect } from "react";
import useProducts from "../../hooks/useProducts";
import AddProductModal from "../../components/admin/AddProductModal";
import EditProductModal from "../../components/admin/EditProductModal";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import BackAxios from "../../api/axios";
import { Star, StarOff } from "lucide-react";

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const { products, pagination, loading, fetchProducts } =
    useProducts(searchTerm, currentPage);

  const toggleFeatured = async (productId) => {
    try {
      await BackAxios.patch(`/api/products/${productId}/toggle-featured`);
      fetchProducts(); // Refresh the products list
    } catch (error) {
      console.error("Error toggling featured status:", error);
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
    try {
      const response = await BackAxios.get("/api/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };
    fetchCategories()
  }, []);

  

  return (
    <div className="p-6 relative bg-gray-50 dark:bg-gray-900 min-h-screen">

      {loading && <LoadingOverlay />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Products Management
        </h1>
      </div>

      {/* Search + Add */}
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border border-gray-300 dark:border-gray-600 p-2 rounded w-1/3 dark:bg-gray-700 dark:text-gray-100"
          value={searchTerm}
          onChange={(e) => {
            setCurrentPage(1);
            setSearchTerm(e.target.value);
          }}
        />

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3 text-center">Featured</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-t hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
                >
                  <td className="p-3">
                    {product.image ? (
                      <img
                        src={`http://localhost:8000/storage/${product.image}`}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                    ) : (
                      <div className="w-14 h-14 bg-gray-200 rounded"></div>
                    )}
                  </td>

                  <td className="p-3 font-medium">
                    {product.name}
                  </td>

                  <td className="p-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                      {product.category?.name || 'No Category'}
                    </span>
                  </td>

                  <td className="p-3 text-green-600 font-semibold">
                    ${product.price}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        product.stock > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    <button
                      onClick={() => toggleFeatured(product.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        product.featured
                          ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                          : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                      }`}
                      title={product.featured ? "Remove from featured" : "Mark as featured"}
                    >
                      {product.featured ? <Star className="w-5 h-5" /> : <StarOff className="w-5 h-5" />}
                    </button>
                  </td>

                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => setEditProduct(product)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => setDeleteProduct(product)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.last_page > 1 && (
        <div className="flex justify-center items-center mt-6 space-x-2">

          <button
            disabled={pagination.current_page <= 1}
            onClick={() =>
              setCurrentPage(pagination.current_page - 1)
            }
            className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            Prev
          </button>

          <span className="font-medium text-gray-700 dark:text-gray-300">
            Page {pagination.current_page} of{" "}
            {pagination.last_page}
          </span>

          <button
            disabled={
              pagination.current_page >= pagination.last_page
            }
            onClick={() =>
              setCurrentPage(pagination.current_page + 1)
            }
            className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <AddProductModal
          closeModal={() => setShowAddModal(false)}
          refresh={fetchProducts}
          categories={categories}
        />
      )}

      {editProduct && (
        <EditProductModal
          product={editProduct}
          closeModal={() => setEditProduct(null)}
          refresh={fetchProducts}
          categories={categories}
        />
      )}

      {deleteProduct && (
        <ConfirmDeleteModal
          product={deleteProduct}
          closeModal={() => setDeleteProduct(null)}
          refresh={fetchProducts}
        />
      )}
    </div>
  );
}
