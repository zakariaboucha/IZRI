import { useState, useEffect } from "react";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";

export default function StockMovements() {
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [filterType, setFilterType] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  useEffect(() => {
    fetchMovements();
  }, [searchTerm, currentPage, filterType, dateRange]);

  const fetchMovements = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get("/api/stock/movements", {
        params: { 
          search: searchTerm, 
          page: currentPage,
          type: filterType !== "all" ? filterType : null,
          start_date: dateRange.start,
          end_date: dateRange.end
        }
      });
      setMovements(response.data.data);
      setPagination(response.data);
    } catch (error) {
      console.error("Error fetching stock movements:", error);
    } finally {
      setLoading(false);
    }
  };

  const getMovementTypeColor = (type) => {
    switch (type) {
      case "sale":
        return "bg-red-100 text-red-700";
      case "purchase":
        return "bg-green-100 text-green-700";
      case "adjustment":
        return "bg-blue-100 text-blue-700";
      case "return":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getMovementIcon = (type) => {
    switch (type) {
      case "sale":
        return "📉";
      case "purchase":
        return "📈";
      case "adjustment":
        return "⚙️";
      case "return":
        return "🔄";
      default:
        return "📦";
    }
  };

  return (
    <div className="p-6 relative bg-gray-50 dark:bg-gray-900 min-h-screen">
      {loading && <LoadingOverlay />}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Stock Movements
        </h1>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            value={searchTerm}
            onChange={(e) => {
              setCurrentPage(1);
              setSearchTerm(e.target.value);
            }}
          />

          <select
            value={filterType}
            onChange={(e) => {
              setCurrentPage(1);
              setFilterType(e.target.value);
            }}
            className="border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
          >
            <option value="all">All Types</option>
            <option value="sale">Sales</option>
            <option value="purchase">Purchases</option>
            <option value="adjustment">Adjustments</option>
            <option value="return">Returns</option>
          </select>

          <input
            type="date"
            placeholder="Start date"
            className="border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          />

          <input
            type="date"
            placeholder="End date"
            className="border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-gray-100"
            value={dateRange.end}
            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Movements</h3>
          <p className="text-2xl font-bold text-blue-600">{pagination.total || 0}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Sales</h3>
          <p className="text-2xl font-bold text-red-600">
            {movements.filter(m => m.type === 'sale').length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Purchases</h3>
          <p className="text-2xl font-bold text-green-600">
            {movements.filter(m => m.type === 'purchase').length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Adjustments</h3>
          <p className="text-2xl font-bold text-blue-600">
            {movements.filter(m => m.type === 'adjustment').length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">Date & Time</th>
              <th className="p-3">Product</th>
              <th className="p-3">Type</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Stock Before</th>
              <th className="p-3">Stock After</th>
              <th className="p-3">Reference</th>
              <th className="p-3">User</th>
            </tr>
          </thead>

          <tbody>
            {movements.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500">
                  No stock movements found
                </td>
              </tr>
            ) : (
              movements.map((movement) => (
                <tr
                  key={movement.id}
                  className="border-t hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"
                >
                  <td className="p-3">
                    <div className="text-sm">
                      <div>{new Date(movement.created_at).toLocaleDateString()}</div>
                      <div className="text-gray-500 dark:text-gray-400">
                        {new Date(movement.created_at).toLocaleTimeString()}
                      </div>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {movement.product?.image && (
                        <img
                          src={`http://localhost:8000/storage/${movement.product.image}`}
                          alt={movement.product.name}
                          className="w-8 h-8 object-cover rounded"
                        />
                      )}
                      <span className="font-medium">{movement.product?.name}</span>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <span>{getMovementIcon(movement.type)}</span>
                      <span className={`px-2 py-1 rounded text-sm ${getMovementTypeColor(movement.type)}`}>
                        {movement.type.charAt(0).toUpperCase() + movement.type.slice(1)}
                      </span>
                    </div>
                  </td>

                  <td className="p-3">
                    <span className={`font-semibold ${
                      movement.quantity > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                    </span>
                  </td>

                  <td className="p-3 text-gray-600 dark:text-gray-300">
                    {movement.stock_before}
                  </td>

                  <td className="p-3 font-medium">
                    {movement.stock_after}
                  </td>

                  <td className="p-3 text-gray-600 dark:text-gray-300">
                    {movement.reference || '-'}
                  </td>

                  <td className="p-3">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                      {movement.user?.name || 'System'}
                    </span>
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
