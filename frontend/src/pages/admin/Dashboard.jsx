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

  if(!stats) return <p>Loading...</p>;

  return(
    <div className="space-y-8">
  
      <h1 className="text-3xl font-bold">
        Dashboard Overview
      </h1>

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
        title="Grouth"
        value={stats.growth}
        icon={<FiDollarSign />}
        growth={stats.growth}
      />

      </div>

      <RevenueChart />
    
    </div>

  );
}



