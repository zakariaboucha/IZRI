import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import ConfirmDeleteModal from "../../components/admin/ConfirmDeleteModal";
import { motion, AnimatePresence } from "framer-motion";
import { FiLayers, FiX, FiCheckCircle, FiPlus, FiBox, FiMaximize2, FiCpu, FiDroplet } from "react-icons/fi";
import gsap from "gsap";
import toast from "react-hot-toast";

const ATTRIBUTE_TYPES = [
  { id: 'frame-colors', name: 'Frame Colors', icon: <FiDroplet /> },
  { id: 'frame-sizes', name: 'Frame Sizes', icon: <FiMaximize2 /> },
  { id: 'frame-materials', name: 'Frame Materials', icon: <FiLayers /> },
  { id: 'lens-materials', name: 'Lens Materials', icon: <FiBox /> },
  { id: 'lens-types', name: 'Lens Types', icon: <FiCpu /> }
];

export default function AdminProductAttributes() {
  const [activeTab, setActiveTab] = useState('frame-colors');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const tbodyRef = useRef(null);

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await BackAxios.get(`/api/admin/attributes/${activeTab}`);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching attributes:", error);
      toast.error("Failed to load attributes");
    } finally {
      setLoading(false);
    }
  };

  // Stagger animation for table rows
  useEffect(() => {
    if (!loading && items.length > 0 && tbodyRef.current) {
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
  }, [loading, items]);

  const handleAdd = async (data) => {
    try {
      await BackAxios.post(`/api/admin/attributes/${activeTab}`, data);
      fetchItems();
      setShowAddModal(false);
      toast.success("Attribute added successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error adding attribute");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await BackAxios.put(`/api/admin/attributes/${activeTab}/${editItem.id}`, data);
      fetchItems();
      setEditItem(null);
      toast.success("Attribute updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error updating attribute");
    }
  };

  const handleDelete = async () => {
    try {
      await BackAxios.delete(`/api/admin/attributes/${activeTab}/${deleteItem.id}`);
      fetchItems();
      setDeleteItem(null);
      toast.success("Attribute deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete attribute");
    }
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">
            Product Attributes
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage frame options, lens types and materials.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 gap-2 active:scale-95"
        >
          <FiPlus className="w-5 h-5" />
          Add New {ATTRIBUTE_TYPES.find(t => t.id === activeTab)?.name.slice(0, -1)}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
        {ATTRIBUTE_TYPES.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap border ${
              activeTab === tab.id
                ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20"
                : "bg-white dark:bg-[#1C1F26] border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <span className={activeTab === tab.id ? "text-white" : "text-blue-500"}>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {/* Content Table */}
      <div className="bg-white dark:bg-[#1C1F26] ring-1 ring-gray-200 dark:ring-gray-800/60 rounded-xl overflow-hidden shadow-sm min-h-[400px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-full divide-y divide-gray-200 dark:divide-gray-800/60">
            <thead className="bg-gray-50/50 dark:bg-gray-800/30">
              <tr>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody ref={tbodyRef} className="divide-y divide-gray-100 dark:divide-gray-800/60 bg-white dark:bg-[#1C1F26]">
              {loading ? (
                <tr>
                  <td colSpan="3" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-10 h-10 border-4 border-blue-100 dark:border-blue-900/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm font-medium animate-pulse uppercase tracking-widest text-[10px]">Loading attributes...</div>
                    </div>
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">⚙️</div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">No {activeTab.replace('-', ' ')} found</h3>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Add some attributes to get started.</p>
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 group transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-medium text-gray-400">
                      #{item.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                      {item.name}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditItem(item)}
                          className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#1C1F26] text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 rounded shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => setDeleteItem(item)}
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
        </div>
      </div>

      <AnimatePresence>
        {/* Modal Logic */}
        {(showAddModal || editItem) && (
          <AttributeModal
            title={editItem ? `Edit ${activeTab.replace('-', ' ').slice(0, -1)}` : `Add New ${activeTab.replace('-', ' ').slice(0, -1)}`}
            initialName={editItem?.name || ""}
            onClose={() => {
              setShowAddModal(false);
              setEditItem(null);
            }}
            onSubmit={editItem ? handleUpdate : handleAdd}
          />
        )}

        {deleteItem && (
          <ConfirmDeleteModal
            title="Delete Attribute"
            message={`Are you sure you want to delete "${deleteItem.name}"? This will affect products that use this attribute.`}
            onConfirm={handleDelete}
            closeModal={() => setDeleteItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AttributeModal({ title, initialName, onClose, onSubmit }) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ name });
    setLoading(false);
  };

  useEffect(() => {
    if (modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.95, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );
    }
  }, []);

  return createPortal(
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex justify-center items-center z-[1000] p-4">
      <motion.div 
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white dark:bg-[#1C1F26] w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col"
      >
        <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
              <FiLayers size={20} />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {title}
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
          <label className="block">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Attribute Name</span>
            <input
              type="text"
              placeholder="Enter name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
              required
              autoFocus
            />
          </label>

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
                <>
                  Save <FiCheckCircle />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>,
    document.body
  );
}
