import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";

export default function ConfirmDeleteModal({ product, closeModal, refresh }) {

  const handleDelete = async () => {
    try {
      await BackAxios.delete(`/api/products/${product.id}`);
      toast.success("Product deleted successfully");
      refresh();
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error deleting product");
      console.error(err);
    }
  };

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-70">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-80">
        <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">Delete Product?</h2>
        <p className="mb-4 text-gray-600 dark:text-gray-300">Are you sure you want to delete {product.name}?</p>
        <div className="flex justify-end space-x-2">
          <button onClick={closeModal} className="border border-gray-300 dark:border-gray-600 px-4 py-2 rounded dark:text-gray-100">Cancel</button>
          <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
        </div>
      </div>
    </div>,
    document.body
  );
}