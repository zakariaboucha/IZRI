import { useState, useEffect, useRef } from "react";
import useProducts from "../../hooks/useProducts";
import AddProductModal from "../../components/admin/AddProductModal";
import EditProductModal from "../../components/admin/EditProductModal";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import BackAxios from "../../api/axios";
import { Star, StarOff } from "lucide-react";
import toast from "react-hot-toast";
import gsap from "gsap";

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const tbodyRef = useRef(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const { products, pagination, loading, fetchProducts } =
    useProducts(searchTerm, currentPage);

  // Stagger animation for table rows
  useEffect(() => {
    if (!loading && products.length > 0 && tbodyRef.current) {
      gsap.fromTo(tbodyRef.current.children,
        { opacity: 0, x: -10 },
        { 
          opacity: 1, 
          x: 0, 
          stagger: 0.05, 
          duration: 0.4, 
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }
  }, [loading, products]);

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
    <div className="relative">

      {/* Removed LoadingOverlay to show consistent full table loading */}

      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your inventory, prices, and optical attributes.
          </p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search products..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
              value={searchTerm}
              onChange={(e) => {
                setCurrentPage(1);
                setSearchTerm(e.target.value);
              }}
            />
          </div>

          <button
            onClick={() => window.location.href = '/admin/product-attributes'}
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-[#1C1F26] hover:bg-gray-50 dark:hover:bg-[#2D3139] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors whitespace-nowrap"
          >
            Attributes
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors whitespace-nowrap"
          >
            <svg className="-ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
          <thead className="bg-gray-50/50 dark:bg-gray-800/30">
            <tr>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Featured</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>

          <tbody 
            ref={tbodyRef}
            className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]"
          >
            {loading ? (
              <tr>
                <td colSpan="6" className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading products list...</div>
                  </div>
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <div className="h-12 w-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3 text-gray-400">
                      <StarOff className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">No products found</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Get started by adding a new product.</p>
                  </div>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <span className="text-gray-400 text-xs">No img</span>
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {product.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          ID: #{product.id}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border border-blue-100 dark:border-blue-800">
                      {product.category?.name || 'Uncategorized'}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {parseFloat(product.price).toFixed(2)} MAD
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        product.stock > product.low_stock_limit
                          ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                          : product.stock > 0 
                            ? "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800"
                            : "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800"
                      }`}
                    >
                      {product.stock} in stock
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => toggleFeatured(product.id)}
                      className={`p-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${
                        product.featured
                          ? "bg-amber-100 text-amber-600 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-400"
                          : "bg-gray-100 text-gray-400 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                      }`}
                      title={product.featured ? "Remove from featured" : "Mark as featured"}
                    >
                      {product.featured ? <Star className="w-4 h-4 fill-current" /> : <StarOff className="w-4 h-4" />}
                    </button>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditProduct(product)}
                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteProduct(product)}
                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/30 rounded shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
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
          title="Delete Product"
          message={`Are you sure you want to delete ${deleteProduct.name}? This action cannot be undone.`}
          onConfirm={async () => {
            try {
              await BackAxios.delete(`/api/products/${deleteProduct.id}`);
              toast.success("Product deleted successfully");
              fetchProducts();
              setDeleteProduct(null);
            } catch (err) {
              toast.error(err.response?.data?.message || "Error deleting product");
            }
          }}
          closeModal={() => setDeleteProduct(null)}
        />
      )}
    </div>
  );
}
