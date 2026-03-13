import { useEffect, useState } from "react";
import BackAxios from "../../api/axios";
import StatsCard from "../../components/admin/StatsCard";
import RevenueChart from "../../components/admin/RevenueChart";
import { FiBox, FiUsers, FiShoppingCart, FiDollarSign } from "react-icons/fi";
import AdminTopbar from "../../components/admin/TopBar";

export default function Dashboard(){

  const [stats,setStats] = useState(null);
  const [theme, setTheme] = useState("light");

 
  useEffect(()=>{
    async function fetchStats(){
      const res = await BackAxios.get("/api/admin/dashboard");
      setStats(res.data.stats);
    }
    fetchStats();
  },[]);

  // No longer returning null early

  return (
    <div className="relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
            Dashboard Overview
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg border border-green-100 dark:border-green-800 text-xs font-bold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Live Server
          </div>
        </div>
      </div>

      {!stats ? (
        <div className="flex flex-col items-center justify-center py-40 bg-white dark:bg-[#1C1F26] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm mt-6">
          <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Gathering dashboard metrics...</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            <StatsCard
              title="Products"
              value={stats.products}
              icon={<FiBox />}
              growth={stats.growth}
            />

            <StatsCard
              title="Orders"
              value={stats.orders}
              icon={<FiShoppingCart />}
              growth={stats.growth}
            />

            <StatsCard
              title="Users"
              value={stats.users}
              icon={<FiUsers />}
              growth={stats.growth}
            />

            <StatsCard
              title="Revenue"
              value={stats.revenue}
              icon={<FiDollarSign />}
              growth={stats.growth}
            />
            <StatsCard
              title="Growth"
              value={stats.growth}
              icon={<FiDollarSign />}
              growth={stats.growth}
            />

          </div>

          <div className="mt-10">
            <RevenueChart />
          </div>
        </>
      )}
    
    </div>

  );
}



