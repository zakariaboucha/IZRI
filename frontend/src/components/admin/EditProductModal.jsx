import { useState } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
export default function EditProductModal({ product, closeModal, refresh }) {
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [description, setDescription] = useState(product.description || "");
  const [stock, setStock] = useState(product.stock);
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
      <div className="bg-white p-6 rounded w-96 relative">
        <button onClick={closeModal} className="absolute top-2 right-2">✖</button>
        <h2 className="text-xl font-bold mb-4">Edit Product</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={name} onChange={e => setName(e.target.value)} className="w-full border p-2 rounded"/>
          <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full border p-2 rounded"/>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border p-2 rounded"/>
          <input type="number" value={stock} onChange={e => setStock(e.target.value)} className="w-full border p-2 rounded"/>
          <input type="file" onChange={e => setImage(e.target.files[0])} className="w-full border p-2 rounded"/>

          <div className="flex justify-end space-x-2">
            <button type="button" onClick={closeModal} className="border px-4 py-2 rounded">Cancel</button>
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