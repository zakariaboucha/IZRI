import React from "react";
import toast from "react-hot-toast";
import BackAxios from "../../api/axios";

export default function OrderDetailsModal({ order, closeModal, refresh }) {
  
  const handleStatusChange = async (status) => {
    try {
      console.log('Updating status to:', status);
      const response = await BackAxios.patch(`/api/admin/orders/${order.id}/status`, { status });
      console.log('Response:', response.data);
      toast.success(`Order status updated to ${status}!`);
      refresh();
      closeModal();
    } catch (error) {
      console.error('Error updating status:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded w-96 relative">
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        >
          ✖
        </button>

        <h2 className="text-xl font-bold mb-4">Order #{order.id}</h2>
        <p><strong>Customer:</strong> {order.user?.name || order.name}</p>
        <p><strong>Email:</strong> {order.user?.email || order.email}</p>
        <p><strong>Status:</strong> <span className="capitalize">{order.status}</span></p>
        <p><strong>Total Price:</strong> ${order.total_price}</p>

        <hr className="my-3" />

        <h3 className="font-bold mb-2">Products</h3>
        <ul className="mb-4">
          {(order.orderItems || []).map(item => (
            <li key={item.id} className="flex justify-between border-b py-1">
              <span>{item.product?.name} x {item.quantity}</span>
              <span>${(item.price || 0) * item.quantity}</span>
            </li>
          ))}
        </ul>

        {/* Status Actions */}
        <div className="flex flex-col space-y-2">
          <h4 className="font-bold text-sm">Change Status:</h4>
          
          {order.status === "pending" && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusChange("confirmed")}
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Confirm
              </button>
              <button
                onClick={() => handleStatusChange("processing")}
                className="bg-yellow-600 text-white px-3 py-1 rounded text-sm"
              >
                Processing
              </button>
              <button
                onClick={() => handleStatusChange("canceled")}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Cancel
              </button>
            </div>
          )}

          {order.status === "confirmed" && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusChange("processing")}
                className="bg-yellow-600 text-white px-3 py-1 rounded text-sm"
              >
                Processing
              </button>
              <button
                onClick={() => handleStatusChange("shipped")}
                className="bg-purple-600 text-white px-3 py-1 rounded text-sm"
              >
                Ship
              </button>
              <button
                onClick={() => handleStatusChange("canceled")}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Cancel
              </button>
            </div>
          )}

          {order.status === "processing" && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusChange("shipped")}
                className="bg-purple-600 text-white px-3 py-1 rounded text-sm"
              >
                Ship
              </button>
              <button
                onClick={() => handleStatusChange("canceled")}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Cancel
              </button>
            </div>
          )}

          {order.status === "shipped" && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusChange("delivered")}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm"
              >
                Delivered
              </button>
            </div>
          )}

          {(order.status === "delivered" || order.status === "canceled") && (
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusChange("pending")}
                className="bg-gray-600 text-white px-3 py-1 rounded text-sm"
              >
                Reset to Pending
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}