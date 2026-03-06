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
      <div className="bg-white p-6 rounded w-80">
        <h2 className="text-lg font-bold mb-4">Delete Product?</h2>
        <p className="mb-4">Are you sure you want to delete {product.name}?</p>
        <div className="flex justify-end space-x-2">
          <button onClick={closeModal} className="border px-4 py-2 rounded">Cancel</button>
          <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
        </div>
      </div>
    </div>,
    document.body
  );
}