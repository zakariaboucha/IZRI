import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function LowStock() {
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLowStock();
  }, []);

  const fetchLowStock = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get("/api/stock/low");
      setLowStockItems(response.data);
    } catch (error) {
      console.error("Error fetching low stock items:", error);
    } finally {
      setLoading(false);
    }
  };

  

  const getStockStatus = (item) => {
    if (item.stock === 0) return { color: "bg-red-100 text-red-700", label: "Out of Stock" };
    // If stock is half or less of its low limit, consider it critical
    if (item.stock <= (item.low_stock_limit / 2) || item.stock <= 2) return { color: "bg-red-100 text-red-600", label: "Critical" };
    return { color: "bg-yellow-100 text-yellow-700", label: "Low" };
  };

  return (
    <div className="p-6 relative bg-gray-50 dark:bg-gray-900 min-h-screen">
      {loading && <LoadingOverlay />}

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Low Stock Alerts
        </h1>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Out of Stock</h3>
          <p className="text-2xl font-bold text-red-600">
            {lowStockItems.filter(item => item.stock === 0).length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Critical Alerts</h3>
          <p className="text-2xl font-bold text-orange-600">
            {lowStockItems.filter(item => item.stock > 0 && (item.stock <= (item.low_stock_limit / 2) || item.stock <= 2)).length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Low Stock Total</h3>
          <p className="text-2xl font-bold text-yellow-600">
            {lowStockItems.length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Current Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3">Last Updated</th>
            </tr>
          </thead>

          <tbody>
            {lowStockItems.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No low stock items found 🎉
                </td>
              </tr>
            ) : (
              lowStockItems.map((item) => {
                const status = getStockStatus(item);
                return (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
                  >
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            src={`http://localhost:8000/storage/${item.image}`}
                            alt={item.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-gray-200 rounded"></div>
                        )}
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </td>

                    <td className="p-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {item.category?.name || 'No Category'}
                      </span>
                    </td>

                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-sm font-semibold ${status.color}`}>
                        {item.stock}
                      </span>
                    </td>

                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-sm ${status.color}`}>
                        {status.label}
                      </span>
                    </td>

                    <td className="p-3 text-gray-600 dark:text-gray-300">
                      {new Date(item.updated_at).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      </div>
  );
}
