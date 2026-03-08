import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";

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
    <div className="p-6 relative bg-gray-50 dark:bg-gray-900 min-h-screen">
      {loading && <LoadingOverlay />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Categories Management
        </h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Category
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Description</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500 dark:text-gray-400">
                  No categories found
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr
                  key={category.id}
                  className="border-t hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="p-3 font-medium text-gray-800 dark:text-gray-100">
                    {category.name}
                  </td>

                  <td className="p-3 text-gray-600 dark:text-gray-300">
                    {category.description || '-'}
                  </td>

                  <td className="p-3 text-center space-x-2">
                    <button
                      onClick={() => setEditCategory(category)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => setDeleteCategory(category)}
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
        <DeleteCategoryModal
          category={deleteCategory}
          closeModal={() => setDeleteCategory(null)}
          onConfirm={handleDelete}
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit({ name, description });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-70">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-96 relative">
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 dark:text-gray-400"
        >
          ✖
        </button>
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            rows={3}
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded dark:text-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              {loading ? "Saving..." : category ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Delete Confirmation Modal
function DeleteCategoryModal({ category, closeModal, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-70">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-96 relative">
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 dark:text-gray-400"
        >
          ✖
        </button>
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Delete Category</h2>
        <p className="mb-6 text-gray-600 dark:text-gray-300">
          Are you sure you want to delete "{category.name}"? This action cannot be undone.
        </p>
        <div className="flex justify-end space-x-2">
          <button
            onClick={closeModal}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded dark:text-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
