import { useState } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";

export default function EditProductModal({ product, closeModal, refresh, categories }) {
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [description, setDescription] = useState(product.description || "");
  const [stock, setStock] = useState(product.stock);
  const [lowStockLimit, setLowStockLimit] = useState(product.low_stock_limit || "5");
  const [categoryId, setCategoryId] = useState(product.category_id || "");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("stock", stock);
      formData.append("low_stock_limit", lowStockLimit);
      formData.append("category_id", categoryId);
      if (image) formData.append("image", image);

      await BackAxios.post(`/api/products/${product.id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product updated successfully");
      refresh();
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating product");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-70">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-96 relative">
        <button onClick={closeModal} className="absolute top-2 right-2 text-gray-500 dark:text-gray-400">✖</button>
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Edit Product</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            placeholder="Name"
            required
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input 
            type="number" 
            value={price} 
            onChange={e => setPrice(e.target.value)} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            placeholder="Price"
            required
          />
          <textarea 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            placeholder="Description"
            rows={3}
            required
          />
          <input 
            type="number" 
            value={stock} 
            onChange={e => setStock(e.target.value)} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            placeholder="Stock"
            required
          />
          <input 
            type="number" 
            value={lowStockLimit} 
            onChange={e => setLowStockLimit(e.target.value)} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            placeholder="Low Stock Limit"
            required
          />
          <input 
            type="file" 
            onChange={e => setImage(e.target.files[0])} 
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            accept="image/*"
          />

          <div className="flex justify-end space-x-2">
            <button type="button" onClick={closeModal} className="border border-gray-300 dark:border-gray-600 px-4 py-2 rounded dark:text-gray-100">Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}