import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import couponService from '../../services/couponService';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTag, FiX, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import gsap from 'gsap';

const CouponManager = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [deleteCoupon, setDeleteCoupon] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    type: 'fixed',
    value: '',
    usage_limit: '',
    expires_at: ''
  });
  const tbodyRef = useRef(null);

  useEffect(() => {
    fetchCoupons();
  }, []);

  // Stagger animation for table rows
  useEffect(() => {
    if (!loading && coupons.length > 0 && tbodyRef.current) {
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
  }, [loading, coupons]);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const response = await couponService.getAllCoupons();
      setCoupons(response.data);
    } catch (err) {
      setError('Failed to fetch coupons');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      type: 'fixed',
      value: '',
      usage_limit: '',
      expires_at: ''
    });
    setEditingCoupon(null);
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      usage_limit: coupon.usage_limit || '',
      // Format as YYYY-MM-DD for <input type="date" />
      expires_at: coupon.expires_at ? new Date(coupon.expires_at).toISOString().split('T')[0] : ''
    });
    setShowModal(true);
  };

  const handleSave = async (e, customData) => {
    if (e) e.preventDefault();
    const dataToSave = customData || formData;
    setLoading(true);
    setError('');

    try {
      if (editingCoupon) {
        await couponService.updateCoupon(editingCoupon.id, dataToSave);
        toast.success('Coupon updated successfully!');
      } else {
        await couponService.createCoupon(dataToSave);
        toast.success('Coupon created successfully!');
      }

      await fetchCoupons();
      resetForm();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save coupon');
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteCoupon) return;

    setLoading(true);
    try {
      await couponService.deleteCoupon(deleteCoupon.id);
      toast.success('Coupon deleted successfully');
      await fetchCoupons();
      setDeleteCoupon(null);
    } catch (err) {
      toast.error('Failed to delete coupon');
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
            Coupon Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage discount codes and promotions.</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="inline-flex items-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 gap-2 active:scale-95 disabled:opacity-50"
        >
          <FiTag className="w-5 h-5" />
          Add New Coupon
        </button>
      </div>

      {error && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl mb-6 shadow-sm">
          {error}
        </div>
      )}

      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm min-h-[300px]">
        {loading && coupons.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading coupons list...</div>
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
            <thead className="bg-gray-50/50 dark:bg-gray-800/30">
              <tr>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Code
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Value
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Usage
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Expires
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody ref={tbodyRef} className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    No coupons found.
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white text-sm">
                      {coupon.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold border ${coupon.type === 'fixed'
                        ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800'
                        : 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
                        }`}>
                        {coupon.type === 'fixed' ? 'Fixed' : 'Percentage'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 font-semibold">
                      {coupon.type === 'fixed' ? `$${coupon.value}` : `${coupon.value}%`}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-white">{coupon.used_count}</span>
                      {coupon.usage_limit && <span className="text-gray-500"> / {coupon.usage_limit}</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {coupon.expires_at
                        ? new Date(coupon.expires_at).toLocaleDateString()
                        : <span className="text-gray-500 italic">No expiration</span>
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold border ${coupon.expires_at && new Date(coupon.expires_at) < new Date()
                        ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
                        : coupon.usage_limit && coupon.used_count >= coupon.usage_limit
                          ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800'
                          : 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800'
                        }`}>
                        {coupon.expires_at && new Date(coupon.expires_at) < new Date()
                          ? 'Expired'
                          : coupon.usage_limit && coupon.used_count >= coupon.usage_limit
                            ? 'Used Up'
                            : 'Active'
                        }
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(coupon)}
                          className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteCoupon(coupon)}
                          className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/30 rounded shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <CouponModal 
            onClose={() => setShowModal(false)}
            onSave={handleSave}
            editingCoupon={editingCoupon}
            initialData={formData}
            loading={loading}
          />
        )}

        {deleteCoupon && (
          <ConfirmDeleteModal
            title="Delete Coupon"
            message={`Are you sure you want to delete coupon code "${deleteCoupon.code}"? This action cannot be undone.`}
            onConfirm={handleDelete}
            closeModal={() => setDeleteCoupon(null)}
            loading={loading}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const CouponModal = ({ onClose, onSave, editingCoupon, initialData, loading }) => {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(e, formData);
  };

  return createPortal(
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[1000] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white dark:bg-[#1C1F26] rounded-[32px] shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
              <FiTag size={20} />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {editingCoupon ? 'Edit Coupon' : 'New Coupon'}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Coupon Code</span>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                required
                className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                placeholder="e.g. SUMMER2024"
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Type</span>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                >
                  <option value="fixed">Fixed ($)</option>
                  <option value="percentage">Percent (%)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Value</span>
                <input
                  type="number"
                  name="value"
                  value={formData.value}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                  placeholder="0.00"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Usage Limit</span>
                <input
                  type="number"
                  name="usage_limit"
                  value={formData.usage_limit}
                  onChange={handleInputChange}
                  min="1"
                  className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                  placeholder="Unlimited"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Expiry Date</span>
                <input
                  type="date"
                  name="expires_at"
                  value={formData.expires_at}
                  onChange={handleInputChange}
                  className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                />
              </label>
            </div>
          </div>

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
              disabled={loading}
              className="flex-1 px-6 py-3.5 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>{editingCoupon ? 'Update' : 'Create'} <FiCheckCircle /></>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>,
    document.body
  );
};

export default CouponManager;
