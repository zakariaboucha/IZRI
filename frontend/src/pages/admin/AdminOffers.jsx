import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Tag, Plus, Pencil, Trash2, X, Calendar,
    Percent, DollarSign, CheckCircle2, XCircle,
    ChevronDown, Loader2, AlertTriangle
} from "lucide-react";
import { toast } from "react-hot-toast";
import offerService from "../../services/offerService";
import productService from "../../services/productService";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";

const BASE_URL = "http://localhost:8000";

const statusBadge = (offer) => {
    const now = new Date();
    const start = new Date(offer.start_at);
    const end = new Date(offer.end_at);
    if (!offer.active) return { label: "Disabled", cls: "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400" };
    if (now < start) return { label: "Upcoming", cls: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" };
    if (now > end) return { label: "Expired", cls: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" };
    return { label: "Active", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" };
};

const fmtDate = (d) => {
    if (!d) return "";
    const dt = new Date(d);
    const pad = (n) => String(n).padStart(2, "0");
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
};

function OfferModal({ offer, products, onClose, onSaved }) {
    const isEdit = !!offer;
    const [form, setForm] = useState({
        product_id: offer?.product_id ?? "",
        title: offer?.title ?? "",
        description: offer?.description ?? "",
        discount_percent: offer?.discount_percent ?? "",
        discount_amount: offer?.discount_amount ?? "",
        start_at: offer ? fmtDate(offer.start_at) : "",
        end_at: offer ? fmtDate(offer.end_at) : "",
        active: offer?.active ?? true,
    });
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.product_id || !form.title || !form.start_at || !form.end_at) {
            toast.error("Please fill all required fields.");
            return;
        }
        setSaving(true);
        try {
            if (isEdit) {
                await offerService.adminUpdate(offer.id, form);
                toast.success("Offer updated ✓");
            } else {
                await offerService.adminCreate(form);
                toast.success("Offer created & notifications sent ✓");
            }
            onSaved();
            onClose();
        } catch (err) {
            const msg = err?.response?.data?.message || "Failed to save offer.";
            toast.error(msg);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex justify-center items-center z-[1000] p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white dark:bg-[#1C1F26] rounded-[32px] shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col border border-gray-100 dark:border-gray-800"
            >
                {/* Header */}
                <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center bg-rose-500 rounded-xl text-white shadow-lg shadow-rose-200 dark:shadow-rose-900/20 text-rose-600">
                            <Tag size={20} className="text-white" />
                        </div>
                        <h2 className="text-xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                            {isEdit ? "Edit Offer" : "Create New Offer"}
                        </h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto custom-scrollbar">
                    {/* Product */}
                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Target Product</span>
                            <select
                                name="product_id"
                                value={form.product_id}
                                onChange={handleChange}
                                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                            >
                                <option value="">— Select a product —</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Offer Title</span>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Summer Sale – 20% Off"
                                value={form.title}
                                onChange={handleChange}
                                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                            />
                        </label>

                        <label className="block">
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Description</span>
                            <textarea
                                name="description"
                                placeholder="Describe the offer…"
                                rows={3}
                                value={form.description}
                                onChange={handleChange}
                                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm resize-none"
                            />
                        </label>

                        <div className="grid grid-cols-2 gap-4">
                            <label className="block">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1 flex items-center gap-1">Discount %</span>
                                <input
                                    type="number"
                                    name="discount_percent"
                                    placeholder="0–100"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    value={form.discount_percent}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                                />
                            </label>
                            <label className="block">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Discount Amount</span>
                                <input
                                    type="number"
                                    name="discount_amount"
                                    placeholder="e.g. 15.00"
                                    min="0"
                                    step="0.01"
                                    value={form.discount_amount}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <label className="block">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Start Date</span>
                                <input
                                    type="datetime-local"
                                    name="start_at"
                                    value={form.start_at}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                                />
                            </label>
                            <label className="block">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">End Date</span>
                                <input
                                    type="datetime-local"
                                    name="end_at"
                                    value={form.end_at}
                                    onChange={handleChange}
                                    className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm"
                                />
                            </label>
                        </div>

                        <div className="flex items-center gap-3 bg-gray-50/50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="active"
                                    checked={form.active}
                                    onChange={handleChange}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-rose-500"></div>
                            </label>
                            <div>
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Active Offer</span>
                                <p className="text-[10px] text-gray-500">Visible to users on catalog</p>
                            </div>
                        </div>

                        {!isEdit && (
                            <div className="flex items-start gap-3 bg-blue-50/50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-300 text-[10px] px-4 py-3 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                <AlertTriangle size={16} className="shrink-0" />
                                <span>Note: Creating this offer will automatically notify all app users. Subscribers will also receive an email alert.</span>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3.5 rounded-2xl font-bold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border border-gray-200 dark:border-gray-700 active:scale-95"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-1 px-6 py-3.5 rounded-2xl font-bold bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-200 dark:shadow-rose-900/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {saving ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <>
                                    {isEdit ? "Update Offer" : "Create Offer"} <CheckCircle2 size={18} />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}

{/* Delete Modal usage in return */ }
/* We'll replace the DeleteModal function usage inside AdminOffers with ConfirmDeleteModal */

/* ── Main Admin Offers Page ────────────────────────────────── */
export default function AdminOffers() {
    const [offers, setOffers] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editOffer, setEditOffer] = useState(null);
    const [deleteOffer, setDeleteOffer] = useState(null);

    const fetchOffers = () => {
        setLoading(true);
        offerService.adminGetAll()
            .then(res => setOffers(res.data))
            .catch(() => toast.error("Failed to load offers."))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOffers();
        productService.getAll(1, "")
            .then(res => setProducts(res.data.data ?? res.data))
            .catch(() => { });
    }, []);

    const openCreate = () => { setEditOffer(null); setShowModal(true); };
    const openEdit = (o) => { setEditOffer(o); setShowModal(true); };

    return (
        <div className="relative">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                        <Tag className="text-rose-500" size={24} /> Offers
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Create promotions — dashboard &amp; email notifications are sent automatically.
                    </p>
                </div>
                <button
                    onClick={openCreate}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
                >
                    <Plus size={16} /> New Offer
                </button>
            </div>

            {/* Stats Row */}
            {!loading && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total", value: offers.length, color: "blue", textClass: "text-blue-600 dark:text-blue-500" },
                        { label: "Active", value: offers.filter(o => statusBadge(o).label === "Active").length, color: "emerald", textClass: "text-emerald-600 dark:text-emerald-500" },
                        { label: "Upcoming", value: offers.filter(o => statusBadge(o).label === "Upcoming").length, color: "violet", textClass: "text-violet-600 dark:text-violet-500" },
                        { label: "Expired", value: offers.filter(o => statusBadge(o).label === "Expired").length, color: "rose", textClass: "text-rose-600 dark:text-rose-500" },
                    ].map(stat => (
                        <div key={stat.label} className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl p-4 shadow-sm flex flex-col justify-center">
                            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
                            <p className={`text-2xl font-bold ${stat.textClass}`}>{stat.value}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Table */}
            <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm">
                {loading ? (
                    <div className="p-12 text-center flex flex-col items-center">
                        <div className="w-8 h-8 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin mb-4"></div>
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium">Loading offers...</div>
                    </div>
                ) : offers.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500">
                            <Tag size={32} />
                        </div>
                        <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No offers found</h3>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Get started by creating a new promotional offer.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
                            <thead className="bg-gray-50/50 dark:bg-gray-800/30">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Discount</th>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Period</th>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Status</th>
                                    <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
                                {offers.map((offer) => {
                                    const badge = statusBadge(offer);
                                    const img = offer.product?.image ? `${BASE_URL}/storage/${offer.product.image}` : null;
                                    return (
                                        <tr key={offer.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
                                            {/* Product */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    {img ? (
                                                        <img src={img} alt="" className="w-10 h-10 rounded-lg object-cover ring-1 ring-gray-200 dark:ring-gray-700" />
                                                    ) : (
                                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center ring-1 ring-gray-200 dark:ring-gray-700">
                                                            <Tag size={16} className="text-gray-400" />
                                                        </div>
                                                    )}
                                                    <span className="font-medium text-sm text-gray-900 dark:text-gray-100">
                                                        {offer.product?.name ?? "—"}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Title */}
                                            <td className="px-6 py-4 max-w-xs">
                                                <p className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate">{offer.title}</p>
                                                {offer.description && (
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[200px] mt-0.5">{offer.description}</p>
                                                )}
                                            </td>

                                            {/* Discount */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {offer.discount_percent ? (
                                                    <span className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 font-semibold text-xs px-2.5 py-1 rounded-md border border-rose-100 dark:border-rose-800/30">
                                                        <Percent size={12} /> {offer.discount_percent}%
                                                    </span>
                                                ) : offer.discount_amount ? (
                                                    <span className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 font-semibold text-xs px-2.5 py-1 rounded-md border border-amber-100 dark:border-amber-800/30">
                                                        <DollarSign size={12} /> {offer.discount_amount}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm italic">—</span>
                                                )}
                                            </td>

                                            {/* Period */}
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                                                <div className="flex flex-col gap-1 text-xs">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-gray-400 dark:text-gray-500">From:</span> {new Date(offer.start_at).toLocaleDateString()}
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-gray-400 dark:text-gray-500">To:</span> {new Date(offer.end_at).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badge.label === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800/30" :
                                                        badge.label === "Upcoming" ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/30" :
                                                            badge.label === "Expired" ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800/30" :
                                                                "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800/50 dark:text-gray-400 dark:border-gray-700"
                                                    }`}>
                                                    {badge.label === "Active" ? <CheckCircle2 size={12} /> : badge.label === "Upcoming" ? <Calendar size={12} /> : <XCircle size={12} />}
                                                    {badge.label}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                                <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => openEdit(offer)}
                                                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteOffer(offer)}
                                                        className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/30 rounded shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modals */}
            <AnimatePresence>
                {showModal && (
                    <OfferModal
                        offer={editOffer}
                        products={products}
                        onClose={() => setShowModal(false)}
                        onSaved={fetchOffers}
                    />
                )}
                {deleteOffer && (
                    <ConfirmDeleteModal
                        title="Delete Offer"
                        message={`Are you sure you want to delete "${deleteOffer.title}"? This action cannot be undone.`}
                        onConfirm={async () => {
                            try {
                                await offerService.adminDelete(deleteOffer.id);
                                toast.success("Offer deleted.");
                                fetchOffers();
                                setDeleteOffer(null);
                            } catch {
                                toast.error("Failed to delete offer.");
                            }
                        }}
                        closeModal={() => setDeleteOffer(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
