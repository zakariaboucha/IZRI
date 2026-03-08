import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function StockList() {
  const [stock, setStock] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchStock();
  }, [searchTerm, currentPage]);

  const fetchStock = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get("/api/stock", {
        params: { search: searchTerm, page: currentPage }
      });
      setStock(response.data.data);
      setPagination(response.data);
    } catch (error) {
      console.error("Error fetching stock:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (productId, newStock) => {
    try {
      console.log(`Updating stock for product ${productId} to ${newStock}`);
      const response = await BackAxios.put(`/api/stock/${productId}`, { stock: newStock });
      console.log('Stock update response:', response.data);
      fetchStock();
    } catch (error) {
      console.error("Error updating stock:", error.response?.data || error.message);
      alert('Failed to update stock: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="p-6 relative bg-gray-50 dark:bg-gray-900 min-h-screen">
      {loading && <LoadingOverlay />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Stock List
        </h1>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border border-gray-300 dark:border-gray-600 p-2 rounded w-1/3 dark:bg-gray-700 dark:text-gray-100"
          value={searchTerm}
          onChange={(e) => {
            setCurrentPage(1);
            setSearchTerm(e.target.value);
          }}
        />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Current Stock</th>
              <th className="p-3">Last Updated</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {stock.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No stock data found
                </td>
              </tr>
            ) : (
              stock.map((item) => (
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
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        item.stock > 10
                          ? "bg-green-100 text-green-700"
                          : item.stock > 0
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </td>

                  <td className="p-3 text-gray-600 dark:text-gray-300">
                    {new Date(item.updated_at).toLocaleDateString()}
                  </td>

                  <td className="p-3 text-center">
                    <input
                      type="number"
                      min="0"
                      defaultValue={item.stock}
                      className="w-20 p-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-gray-100 text-center"
                      onBlur={(e) => {
                        const newStock = parseInt(e.target.value);
                        if (newStock !== item.stock && newStock >= 0) {
                          handleStockUpdate(item.id, newStock);
                        }
                      }}
                    />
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
            onClick={() => setCurrentPage(pagination.current_page - 1)}
            className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            Prev
          </button>

          <span className="font-medium text-gray-700 dark:text-gray-300">
            Page {pagination.current_page} of {pagination.last_page}
          </span>

          <button
            disabled={pagination.current_page >= pagination.last_page}
            onClick={() => setCurrentPage(pagination.current_page + 1)}
            className="px-3 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
