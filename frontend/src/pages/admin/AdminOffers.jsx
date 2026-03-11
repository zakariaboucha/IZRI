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

const BASE_URL = "http://localhost:8000";

const statusBadge = (offer) => {
    const now   = new Date();
    const start = new Date(offer.start_at);
    const end   = new Date(offer.end_at);
    if (!offer.active) return { label: "Disabled",  cls: "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400" };
    if (now < start)  return { label: "Upcoming",   cls: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" };
    if (now > end)    return { label: "Expired",    cls: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" };
    return               { label: "Active",     cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" };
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
        product_id:       offer?.product_id       ?? "",
        title:            offer?.title            ?? "",
        description:      offer?.description      ?? "",
        discount_percent: offer?.discount_percent ?? "",
        discount_amount:  offer?.discount_amount  ?? "",
        start_at:         offer ? fmtDate(offer.start_at) : "",
        end_at:           offer ? fmtDate(offer.end_at)   : "",
        active:           offer?.active           ?? true,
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
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 rounded-lg">
                            <Tag size={18} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                            {isEdit ? "Edit Offer" : "Create New Offer"}
                        </h2>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Product */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Product <span className="text-rose-500">*</span>
                        </label>
                        <select
                            name="product_id"
                            value={form.product_id}
                            onChange={handleChange}
                            className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                        >
                            <option value="">— Select a product —</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                            ))}
                        </select>
                    </div>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Offer Title <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            placeholder="e.g. Summer Sale – 20% Off"
                            value={form.title}
                            onChange={handleChange}
                            className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description (optional)</label>
                        <textarea
                            name="description"
                            placeholder="Describe the offer…"
                            rows={3}
                            value={form.description}
                            onChange={handleChange}
                            className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none resize-none"
                        />
                    </div>

                    {/* Discounts – side by side */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1">
                                <Percent size={13} /> Discount %
                            </label>
                            <input
                                type="number"
                                name="discount_percent"
                                placeholder="0–100"
                                min="0"
                                max="100"
                                step="0.01"
                                value={form.discount_percent}
                                onChange={handleChange}
                                className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1">
                                <DollarSign size={13} /> Discount Amount
                            </label>
                            <input
                                type="number"
                                name="discount_amount"
                                placeholder="e.g. 15.00"
                                min="0"
                                step="0.01"
                                value={form.discount_amount}
                                onChange={handleChange}
                                className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Start <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="datetime-local"
                                name="start_at"
                                value={form.start_at}
                                onChange={handleChange}
                                className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                End <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="datetime-local"
                                name="end_at"
                                value={form.end_at}
                                onChange={handleChange}
                                className="w-full border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* Active toggle */}
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="active"
                            name="active"
                            checked={form.active}
                            onChange={handleChange}
                            className="w-4 h-4 text-rose-500 rounded border-gray-300 focus:ring-rose-500"
                        />
                        <label htmlFor="active" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Active (visible to users)
                        </label>
                    </div>

                    {/* Note about notifications */}
                    {!isEdit && (
                        <div className="flex items-start gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs px-3 py-2 rounded-xl">
                            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                            <span>All users will receive a dashboard notification. Users who enabled Offer Emails will also get an email.</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-500 hover:bg-rose-600 text-white transition shadow disabled:opacity-60"
                        >
                            {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                            {isEdit ? "Save Changes" : "Create Offer"}
                        </button>
                    </div>
                </form>
            </motion.div>
        </motion.div>
    );
}

/* ── Delete Confirm Modal ──────────────────────────────────── */
function DeleteModal({ offer, onClose, onDeleted }) {
    const [deleting, setDeleting] = useState(false);

    const confirm = async () => {
        setDeleting(true);
        try {
            await offerService.adminDelete(offer.id);
            toast.success("Offer deleted.");
            onDeleted();
            onClose();
        } catch {
            toast.error("Failed to delete offer.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <motion.div
                initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center"
            >
                <div className="flex justify-center mb-4">
                    <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full">
                        <Trash2 size={28} />
                    </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">Delete Offer?</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                    "<span className="font-semibold text-gray-700 dark:text-gray-300">{offer.title}</span>" will be permanently deleted.
                </p>
                <div className="flex gap-3">
                    <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                        Cancel
                    </button>
                    <button onClick={confirm} disabled={deleting} className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-red-500 hover:bg-red-600 text-white transition disabled:opacity-60 flex items-center justify-center gap-2">
                        {deleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                        Delete
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ── Main Admin Offers Page ────────────────────────────────── */
export default function AdminOffers() {
    const [offers,   setOffers]   = useState([]);
    const [products, setProducts] = useState([]);
    const [loading,  setLoading]  = useState(true);
    const [showModal,  setShowModal]  = useState(false);
    const [editOffer,  setEditOffer]  = useState(null);
    const [deleteOffer, setDeleteOffer] = useState(null);

    const fetchOffers = () => {
        offerService.adminGetAll()
            .then(res => setOffers(res.data))
            .catch(() => toast.error("Failed to load offers."))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchOffers();
        productService.getAll(1, "")
            .then(res => setProducts(res.data.data ?? res.data))
            .catch(() => {});
    }, []);

    const openCreate = () => { setEditOffer(null); setShowModal(true); };
    const openEdit   = (o) => { setEditOffer(o);   setShowModal(true); };

    return (
        <div className="p-6 min-h-screen bg-gray-50 dark:bg-gray-950">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <Tag className="text-rose-500" size={24} /> Offers Management
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Create promotions — dashboard &amp; email notifications are sent automatically.
                    </p>
                </div>
                <button
                    onClick={openCreate}
                    className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow transition active:scale-95 whitespace-nowrap"
                >
                    <Plus size={18} /> New Offer
                </button>
            </div>

            {/* Stats Row */}
            {!loading && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total",    value: offers.length, color: "blue"    },
                        { label: "Active",   value: offers.filter(o => statusBadge(o).label === "Active").length,   color: "emerald" },
                        { label: "Upcoming", value: offers.filter(o => statusBadge(o).label === "Upcoming").length, color: "violet"  },
                        { label: "Expired",  value: offers.filter(o => statusBadge(o).label === "Expired").length,  color: "rose"    },
                    ].map(stat => (
                        <div key={stat.label} className={`bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 shadow-sm`}>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">{stat.label}</p>
                            <p className={`text-3xl font-extrabold mt-1 text-${stat.color}-600 dark:text-${stat.color}-400`}>{stat.value}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Table */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                {loading ? (
                    <div className="flex flex-col gap-3 p-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-14 rounded-xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
                        ))}
                    </div>
                ) : offers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <Tag size={52} className="text-gray-300 dark:text-gray-700 mb-4" />
                        <p className="text-gray-500 dark:text-gray-400 font-medium">No offers yet. Create your first one!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                <tr>
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3">Title</th>
                                    <th className="px-4 py-3">Discount</th>
                                    <th className="px-4 py-3">Period</th>
                                    <th className="px-4 py-3 text-center">Status</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {offers.map((offer) => {
                                    const badge = statusBadge(offer);
                                    const img   = offer.product?.image ? `${BASE_URL}/storage/${offer.product.image}` : null;
                                    return (
                                        <tr key={offer.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            {/* Product */}
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {img ? (
                                                        <img src={img} alt="" className="w-10 h-10 rounded-lg object-cover" />
                                                    ) : (
                                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                                                            <Tag size={14} className="text-gray-400" />
                                                        </div>
                                                    )}
                                                    <span className="font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">
                                                        {offer.product?.name ?? "—"}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Title */}
                                            <td className="px-4 py-3 max-w-xs">
                                                <p className="font-semibold text-gray-800 dark:text-gray-200 truncate">{offer.title}</p>
                                                {offer.description && (
                                                    <p className="text-xs text-gray-400 truncate max-w-[200px]">{offer.description}</p>
                                                )}
                                            </td>

                                            {/* Discount */}
                                            <td className="px-4 py-3">
                                                {offer.discount_percent ? (
                                                    <span className="inline-flex items-center gap-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-bold text-xs px-2.5 py-1 rounded-full">
                                                        <Percent size={11} /> {offer.discount_percent}%
                                                    </span>
                                                ) : offer.discount_amount ? (
                                                    <span className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold text-xs px-2.5 py-1 rounded-full">
                                                        <DollarSign size={11} /> {offer.discount_amount}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 text-xs">—</span>
                                                )}
                                            </td>

                                            {/* Period */}
                                            <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-500 dark:text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={12} />
                                                    {new Date(offer.start_at).toLocaleDateString()} → {new Date(offer.end_at).toLocaleDateString()}
                                                </div>
                                            </td>

                                            {/* Status */}
                                            <td className="px-4 py-3 text-center">
                                                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}>
                                                    {badge.label === "Active" ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                                                    {badge.label}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        onClick={() => openEdit(offer)}
                                                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 transition"
                                                        title="Edit"
                                                    >
                                                        <Pencil size={15} />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteOffer(offer)}
                                                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={15} />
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
                    <DeleteModal
                        offer={deleteOffer}
                        onClose={() => setDeleteOffer(null)}
                        onDeleted={fetchOffers}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
