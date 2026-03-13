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
    <div className="relative">
      {/* Removed LoadingOverlay to show consistent full table loading */}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
            Low Stock Alerts
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor items that are running out of stock.</p>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-red-200 dark:border-red-900/50 flex flex-col justify-between transition-all hover:shadow-md hover:border-red-300 dark:hover:border-red-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Out of Stock</h3>
          <p className="text-2xl font-bold text-red-600 dark:text-red-500">
            {lowStockItems.filter(item => item.stock === 0).length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-orange-200 dark:border-orange-900/50 flex flex-col justify-between transition-all hover:shadow-md hover:border-orange-300 dark:hover:border-orange-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Critical Alerts</h3>
          <p className="text-2xl font-bold text-orange-600 dark:text-orange-500">
            {lowStockItems.filter(item => item.stock > 0 && (item.stock <= (item.low_stock_limit / 2) || item.stock <= 2)).length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-yellow-200 dark:border-yellow-900/50 flex flex-col justify-between transition-all hover:shadow-md hover:border-yellow-300 dark:hover:border-yellow-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Low Stock Total</h3>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-500">
            {lowStockItems.length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
          <thead className="bg-gray-50/50 dark:bg-gray-800/30">
            <tr>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Current Stock</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Last Updated</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Checking stock alerts...</div>
                  </div>
                </td>
              </tr>
            ) : lowStockItems.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🎉</div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No low stock items found</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">All your inventory is well-stocked.</p>
                </td>
              </tr>
            ) : (
              lowStockItems.map((item) => {
                const status = getStockStatus(item);
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                          {item.image ? (
                            <img
                              src={`http://localhost:8000/storage/${item.image}`}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center">
                              <span className="text-gray-400 text-xs">No img</span>
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">ID: #{item.id}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border border-blue-100 dark:border-blue-800">
                        {item.category?.name || 'Uncategorized'}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.color.replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-').replace('bg-', 'border-').replace(/-\d{3}/, '-200')} `}>
                        {item.stock}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color.replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-')}`}>
                        {status.label}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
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
