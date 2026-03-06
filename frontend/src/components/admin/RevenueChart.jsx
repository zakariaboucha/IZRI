import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import BackAxios from "../../api/axios";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function RevenueChart() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await BackAxios.get("/api/admin/dashboard");
        const labels = res.data.monthlyRevenue?.map(d => `Month ${d.month}`) || [];
        const values = res.data.monthlyRevenue?.map(d => d.revenue) || [];

        setData({
          labels,
          datasets: [
            {
              label: "Revenue",
              data: values,
              backgroundColor: "rgba(34,197,94,0.7)",
              borderRadius: 5,
            }
          ]
        });
      } catch(err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  if(!data) return <p>Loading chart...</p>;

  return (
    <div className="bg-white/20 backdrop-blur-md p-6 rounded-lg shadow">
      <h3 className="text-gray-300 mb-4">Monthly Revenue</h3>
      <Bar data={data} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
    </div>
  );
}