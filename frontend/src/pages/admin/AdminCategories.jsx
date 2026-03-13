import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";
import { motion, AnimatePresence } from "framer-motion";
import { FiTag, FiX, FiCheckCircle } from "react-icons/fi";
import gsap from "gsap";
import toast from "react-hot-toast";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [deleteCategory, setDeleteCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get("/api/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (categoryData) => {
    try {
      await BackAxios.post("/api/categories", categoryData);
      fetchCategories();
      setShowAddModal(false);
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const handleEdit = async (categoryData) => {
    try {
      await BackAxios.put(`/api/categories/${editCategory.id}`, categoryData);
      fetchCategories();
      setEditCategory(null);
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await BackAxios.delete(`/api/categories/${deleteCategory.id}`);
      fetchCategories();
      setDeleteCategory(null);
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return (
    <div className="relative">
      {/* Removed LoadingOverlay to show consistent full table loading */}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Categories</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage your product categories.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm"
        >
          <span>+</span> Add Category
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
            <thead className="bg-gray-50/50 dark:bg-gray-800/30">
              <tr>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
              {loading ? (
                <tr>
                  <td colSpan="3" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading categories...</div>
                    </div>
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📁</div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No categories found</h3>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Get started by creating a new category.</p>
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr
                    key={category.id}
                    className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                      {category.name}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {category.description ? (
                        category.description.length > 50 ? category.description.substring(0, 50) + '...' : category.description
                      ) : (
                        <span className="italic opacity-50">No description</span>
                      )}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditCategory(category)}
                          className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => setDeleteCategory(category)}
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
      </div>

      {/* Add Category Modal */}
      {showAddModal && (
        <CategoryModal
          closeModal={() => setShowAddModal(false)}
          onSubmit={handleAdd}
          title="Add Category"
        />
      )}

      {/* Edit Category Modal */}
      {editCategory && (
        <CategoryModal
          closeModal={() => setEditCategory(null)}
          onSubmit={handleEdit}
          title="Edit Category"
          category={editCategory}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteCategory && (
        <ConfirmDeleteModal
          title="Delete Category"
          message={`Are you sure you want to delete "${deleteCategory.name}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          closeModal={() => setDeleteCategory(null)}
        />
      )}
    </div>
  );
}

// Category Modal Component
function CategoryModal({ closeModal, onSubmit, title, category }) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.95, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit({ name, description });
      toast.success(category ? "Category updated!" : "Category added!");
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex justify-center items-center z-[1000] p-4">
      <motion.div 
        ref={modalRef}
        className="bg-white dark:bg-[#1C1F26] w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col"
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
              <FiTag size={20} />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {title}
            </h2>
          </div>
          <button 
            onClick={closeModal}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Category Name</span>
              <input
                type="text"
                placeholder="e.g. Sunglasses"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                required
                autoFocus
              />
            </label>
            
            <label className="block">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Description</span>
              <textarea
                placeholder="Brief description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none resize-none"
              />
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 px-6 py-3.5 rounded-2xl font-bold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border border-gray-200 dark:border-gray-700 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3.5 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {category ? "Update" : "Create"} <FiCheckCircle />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>,
    document.body
  );
}
