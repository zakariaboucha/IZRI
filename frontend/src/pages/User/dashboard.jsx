import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Calendar, TrendingUp, Loader2, Tag, Percent, DollarSign, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardService from '../../services/dashboardService';
import offerService from '../../services/offerService';
import StatCard from '../../components/dashboard/StatCard';
import GlassCard from '../../components/dashboard/GlassCard';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

const BASE_URL = "http://localhost:8000";

/* ── mini offer card for dashboard ──────────────────────────── */
function DashboardOfferCard({ offer, index }) {
    const product    = offer.product;
    const imageUrl   = product?.image ? `${BASE_URL}/storage/${product.image}` : null;
    const hasPercent = offer.discount_percent && offer.discount_percent > 0;
    const hasAmount  = offer.discount_amount  && offer.discount_amount  > 0;

    const discountedPrice = hasPercent && product?.price
        ? (product.price - (product.price * offer.discount_percent) / 100).toFixed(2)
        : hasAmount && product?.price
        ? (product.price - offer.discount_amount).toFixed(2)
        : null;

    const msDiff   = new Date(offer.end_at) - new Date();
    const daysLeft  = Math.max(0, Math.floor(msDiff / (1000 * 60 * 60 * 24)));
    const hoursLeft = Math.max(0, Math.floor((msDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/40 dark:hover:bg-gray-800/40 transition-colors border border-transparent hover:border-gray-200/50 dark:hover:border-gray-700/50"
        >
            {/* Thumbnail */}
            <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-900/20 dark:to-pink-900/20">
                {imageUrl
                    ? <img src={imageUrl} alt={product?.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center"><Tag size={18} className="text-rose-400" /></div>
                }
                {/* discount pill */}
                {(hasPercent || hasAmount) && (
                    <div className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-tight">
                        {hasPercent ? `${offer.discount_percent}%` : `$${offer.discount_amount}`}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{offer.title}</p>
                {product?.name && (
                    <p className="text-xs text-gray-400 truncate">{product.name}</p>
                )}
                <div className="flex items-center gap-1 mt-0.5 text-[10px] text-amber-500 font-medium">
                    <Clock size={10} />
                    {daysLeft > 0 ? `${daysLeft}d ${hoursLeft}h left` : hoursLeft > 0 ? `${hoursLeft}h left` : 'Expires today'}
                </div>
            </div>

            {/* Price + CTA */}
            <div className="text-right shrink-0">
                {discountedPrice && product?.price && (
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-extrabold text-rose-600 dark:text-rose-400">${discountedPrice}</span>
                        <span className="text-[10px] line-through text-gray-400">${product.price}</span>
                    </div>
                )}
                {product?.id && (
                    <Link
                        to={`/product/${product.id}`}
                        className="mt-1 inline-flex items-center gap-0.5 text-[10px] text-rose-500 hover:text-rose-700 font-semibold"
                    >
                        Shop <ArrowRight size={9} />
                    </Link>
                )}
            </div>
        </motion.div>
    );
}

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total_orders: 0,
        total_spent: 0,
        upcoming_appointments: 0,
        tests_taken: 0
    });
    const [spendingHistory, setSpendingHistory] = useState([]);
    const [offers, setOffers]       = useState([]);
    const [offersLoading, setOffersLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const data = await dashboardService.getStats();
                setStats(data.stats);
                setSpendingHistory(data.spending_history);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchOffers = async () => {
            try {
                const res = await offerService.getActive();
                setOffers(res.data.slice(0, 4)); // show max 4 in dashboard
            } catch {
                // silently fail — offers are optional
            } finally {
                setOffersLoading(false);
            }
        };

        fetchDashboardData();
        fetchOffers();
    }, []);

    // Formatted Data for Charts
    const chartData = {
        labels: spendingHistory.length > 0 ? spendingHistory.map(item => item.month) : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                fill: true,
                label: 'Spending ($)',
                data: spendingHistory.length > 0 ? spendingHistory.map(item => item.total) : [0, 0, 0, 0, 0, 0, 0],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(17, 17, 17, 0.9)',
                titleColor: '#fff',
                bodyColor: '#fff',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                padding: 12,
                cornerRadius: 12,
                titleFont: { weight: 'bold' }
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: 'rgba(156, 163, 175, 0.7)' }
            },
            y: {
                grid: { color: 'rgba(156, 163, 175, 0.1)', drawBorder: false },
                ticks: {
                    color: 'rgba(156, 163, 175, 0.7)',
                    callback: (value) => `$${value}`
                }
            },
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false },
    };

    if (loading) {
        return (
            <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                    <Loader2 className="w-12 h-12 text-blue-600" />
                </motion.div>
                <p className="text-gray-500 font-medium animate-pulse">Loading dashboard statistics...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        Overview
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Here's what's happening with your account today.
                    </p>
                </div>
                <button className="bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-2 rounded-xl text-sm font-medium transition">
                    Download Report
                </button>
            </motion.div>

            {/* 🔹 Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Orders"
                    value={stats.total_orders}
                    icon={ShoppingBag}
                    trend="up"
                    trendValue="New"
                    colorClass="text-blue-500"
                    bgClass="bg-blue-500/10"
                />
                <StatCard
                    title="Total Spent"
                    value={`$${stats.total_spent.toLocaleString()}`}
                    icon={TrendingUp}
                    trend="up"
                    trendValue="Real"
                    colorClass="text-emerald-500"
                    bgClass="bg-emerald-500/10"
                />
                <StatCard
                    title="Upcoming Appointments"
                    value={stats.upcoming_appointments}
                    icon={Calendar}
                    colorClass="text-purple-500"
                    bgClass="bg-purple-500/10"
                />
                <StatCard
                    title="Eye Tests Taken"
                    value={stats.tests_taken}
                    icon={Eye}
                    colorClass="text-amber-500"
                    bgClass="bg-amber-500/10"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* 🔹 Main Chart Area */}
                <div className="lg:col-span-2 relative">
                    <GlassCard className="h-full min-h-[400px] flex flex-col" hoverEffect={false}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Spending Overview</h3>
                            <select className="bg-transparent border border-gray-200 dark:border-gray-700 rounded-lg text-sm p-1.5 focus:ring-0 cursor-pointer dark:text-gray-300">
                                <option>Last 7 months</option>
                                <option>This Year</option>
                            </select>
                        </div>
                        <div className="flex-1 w-full h-full relative">
                            <Line data={chartData} options={chartOptions} />
                        </div>
                    </GlassCard>
                </div>

                {/* 🔹 Special Offers */}
                <div className="relative">
                    <GlassCard className="h-full flex flex-col" hoverEffect={false}>

                        {/* Card header */}
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-lg">
                                    <Sparkles size={16} />
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Special Offers</h3>
                            </div>
                            <Link
                                to="/offers"
                                className="text-sm text-rose-500 hover:text-rose-700 dark:text-rose-400 font-medium hover:underline"
                            >
                                View All
                            </Link>
                        </div>

                        {/* Offer list */}
                        <div className="space-y-1 flex-1">
                            {offersLoading ? (
                                <div className="flex flex-col gap-3">
                                    {[...Array(3)].map((_, i) => (
                                        <div key={i} className="h-14 rounded-xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
                                    ))}
                                </div>
                            ) : offers.length > 0 ? (
                                offers.map((offer, idx) => (
                                    <DashboardOfferCard key={offer.id} offer={offer} index={idx} />
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center py-10 text-gray-400 bg-rose-50/40 dark:bg-rose-900/10 rounded-2xl border border-dashed border-rose-200 dark:border-rose-900">
                                    <Tag size={32} className="mb-2 opacity-30" />
                                    <p className="text-sm font-medium">No active offers right now</p>
                                    <p className="text-xs mt-0.5 text-gray-400">Check back soon for exclusive deals!</p>
                                </div>
                            )}
                        </div>

                        {/* Bottom CTA banner */}
                        <div className="mt-5 p-4 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white relative overflow-hidden group">
                            <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-1.5 mb-1">
                                    <Tag size={14} />
                                    <h4 className="font-bold text-sm">Exclusive Member Deals</h4>
                                </div>
                                <p className="text-xs text-rose-100">Enable offer emails in Settings to never miss a deal.</p>
                                <Link
                                    to="/dashboard/settings"
                                    className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-rose-600 rounded-lg text-xs font-bold shadow-sm hover:shadow-md transition"
                                >
                                    Manage Preferences <ArrowRight size={11} />
                                </Link>
                            </div>
                        </div>

                    </GlassCard>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
