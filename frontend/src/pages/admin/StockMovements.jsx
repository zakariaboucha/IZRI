import { useState, useEffect, useRef } from "react";
import BackAxios from "../../api/axios";
import LoadingOverlay from "../../components/common/LoadingOverlay";
import gsap from "gsap";

export default function StockMovements() {
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [filterType, setFilterType] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const tbodyRef = useRef(null);

  useEffect(() => {
    fetchMovements();
  }, [searchTerm, currentPage, filterType, dateRange]);

  // Stagger animation for table rows
  useEffect(() => {
    if (!loading && movements.length > 0 && tbodyRef.current) {
      gsap.fromTo(tbodyRef.current.children,
        { opacity: 0, x: -10 },
        { 
          opacity: 1, 
          x: 0, 
          stagger: 0.05, 
          duration: 0.4, 
          ease: "power2.out",
          clearProps: "all"
        }
      );
    }
  }, [loading, movements]);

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
      setInitialLoad(false);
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
    <div className="relative">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
            Stock Movements
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track all changes in your product inventory.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-[#1C1F26] p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search products..."
            className="block w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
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
            className="block w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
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
            className="block w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors text-gray-500"
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          />

          <input
            type="date"
            placeholder="End date"
            className="block w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-[#1C1F26] text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors text-gray-500"
            value={dateRange.end}
            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-all hover:shadow-md">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Total Movements</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{pagination.total || 0}</p>
        </div>
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-red-200 dark:border-red-900/50 transition-all hover:shadow-md hover:border-red-300 dark:hover:border-red-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Sales</h3>
          <p className="text-2xl font-bold text-red-600 dark:text-red-500">
            {movements.filter(m => m.type === 'sale').length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-green-200 dark:border-green-900/50 transition-all hover:shadow-md hover:border-green-300 dark:hover:border-green-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Purchases</h3>
          <p className="text-2xl font-bold text-green-600 dark:text-green-500">
            {movements.filter(m => m.type === 'purchase').length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#1C1F26] p-5 rounded-xl shadow-sm border border-blue-200 dark:border-blue-900/50 transition-all hover:shadow-md hover:border-blue-300 dark:hover:border-blue-800">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Adjustments</h3>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-500">
            {movements.filter(m => m.type === 'adjustment').length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm min-h-[400px]">
        <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
          <thead className="bg-gray-50/50 dark:bg-gray-800/30">
            <tr>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date & Time</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quantity</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock Before</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock After</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reference</th>
              <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
            </tr>
          </thead>

          <tbody ref={tbodyRef} className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
            {loading ? (
              <tr>
                <td colSpan="8" className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading history...</div>
                  </div>
                </td>
              </tr>
            ) : movements.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📊</div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No stock movements found</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms.</p>
                </td>
              </tr>
            ) : (
              movements.map((movement) => (
                <tr
                  key={movement.id}
                  className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <div className="font-medium text-gray-900 dark:text-gray-100">{new Date(movement.created_at).toLocaleDateString()}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {new Date(movement.created_at).toLocaleTimeString()}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      {movement.product?.image ? (
                        <div className="h-8 w-8 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img
                            src={`http://localhost:8000/storage/${movement.product.image}`}
                            alt={movement.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-8 w-8 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700"></div>
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{movement.product?.name}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{getMovementIcon(movement.type)}</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getMovementTypeColor(movement.type).replace('text-', 'text-').replace('bg-', 'bg-opacity-20 bg-').replace('bg-', 'border-').replace(/-\d{3}/, '-200')}`}>
                        {movement.type.charAt(0).toUpperCase() + movement.type.slice(1)}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-semibold ${
                      movement.quantity > 0 ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'
                    }`}>
                      {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {movement.stock_before}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                    {movement.stock_after}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-mono">
                    {movement.reference || '-'}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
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
            className="px-4 py-2 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm"
          >
            Prev
          </button>

          <span className="font-medium text-gray-700 dark:text-gray-300 px-4">
            Page {pagination.current_page} of {pagination.last_page}
          </span>

          <button
            disabled={pagination.current_page >= pagination.last_page}
            onClick={() => setCurrentPage(pagination.current_page + 1)}
            className="px-4 py-2 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
