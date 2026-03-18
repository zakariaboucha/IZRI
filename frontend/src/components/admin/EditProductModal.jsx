import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import BackAxios from "../../api/axios";
import toast from "react-hot-toast";
import { 
  FiPackage, FiDollarSign, FiMaximize2, FiCpu, 
  FiCheckCircle, FiImage, FiChevronRight, FiChevronLeft,
  FiX, FiInfo, FiLayers
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const STEPS = [
  { id: 'general', title: 'Basic Info', icon: <FiPackage /> },
  { id: 'pricing', title: 'Pricing & Stock', icon: <FiDollarSign /> },
  { id: 'optical', title: 'Measurements', icon: <FiMaximize2 /> },
  { id: 'attributes', title: 'Attributes', icon: <FiLayers /> },
  { id: 'lens', title: 'Lens Config', icon: <FiCpu /> },
  { id: 'media', title: 'Media', icon: <FiImage /> }
];

export default function EditProductModal({ product, closeModal, refresh, categories }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    name: product.name,
    price: product.price,
    description: product.description || "",
    stock: product.stock,
    lowStockLimit: product.low_stock_limit || "5",
    categoryId: product.category_id || "",
    frameWidth: product.frame_width || "",
    bridgeWidth: product.bridge_width || "",
    templeLength: product.temple_length || "",
    frameMaterialId: product.frame_material_id || "",
    lensMaterialId: product.lens_material_id || "",
    frameTypeId: product.frame_type_id || "",
    featured: product.featured === 1 || product.featured === true,
    image: null,
    imagePreview: product.image ? (product.image.startsWith('http') ? product.image : `/storage/${product.image}`) : null
  });

  const [selectedFrameColors, setSelectedFrameColors] = useState(
    product.frame_colors?.map(c => c.id) || []
  );
  const [selectedFrameSizes, setSelectedFrameSizes] = useState(
    product.frame_sizes?.map(s => s.id) || []
  );
  const [selectedLensTypes, setSelectedLensTypes] = useState(
    product.lens_types?.map(t => ({ typeId: t.id, price: t.pivot.price })) || []
  );

  const [options, setOptions] = useState({
    frameColors: [],
    frameSizes: [],
    frameMaterials: [],
    lensMaterials: [],
    lensTypes: [],
    frameTypes: []
  });

  useEffect(() => {
    // Initial GSAP animation for the modal entrance
    if (modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.95, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );
    }

    const fetchOptions = async () => {
      try {
        const [fc, fs, fm, lm, lt, ft] = await Promise.all([
          BackAxios.get('/api/admin/attributes/frame-colors'),
          BackAxios.get('/api/admin/attributes/frame-sizes'),
          BackAxios.get('/api/admin/attributes/frame-materials'),
          BackAxios.get('/api/admin/attributes/lens-materials'),
          BackAxios.get('/api/admin/attributes/lens-types'),
          BackAxios.get('/api/admin/attributes/frame-types')
        ]);
        setOptions({
          frameColors: fc.data,
          frameSizes: fs.data,
          frameMaterials: fm.data,
          lensMaterials: lm.data,
          lensTypes: lt.data,
          frameTypes: ft.data
        });
      } catch (err) {
        toast.error("Failed to load attributes");
      }
    };
    fetchOptions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ 
        ...prev, 
        image: file, 
        imagePreview: URL.createObjectURL(file) 
      }));
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && key !== 'imagePreview') {
          const backendKey = key === 'lowStockLimit' ? 'low_stock_limit' : 
                            key === 'categoryId' ? 'category_id' : 
                            key.replace(/([A-Z])/g, '_$1').toLowerCase();
          
          // Cast boolean to 1/0 for Laravel validation
          const submitValue = typeof value === 'boolean' ? (value ? 1 : 0) : value;
          data.append(backendKey, submitValue);
        }
      });

      selectedFrameColors.forEach((id, i) => data.append(`frame_colors[${i}]`, id));
      selectedFrameSizes.forEach((id, i) => data.append(`frame_sizes[${i}]`, id));
      selectedLensTypes.forEach((lt, i) => {
        data.append(`lens_types[${i}][id]`, lt.typeId);
        data.append(`lens_types[${i}][price]`, lt.price || 0);
      });

      await BackAxios.post(`/api/products/${product.id}?_method=PUT`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      
      toast.success("Product updated successfully!");
      refresh();
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating product");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => currentStep < STEPS.length - 1 && setCurrentStep(s => s + 1);
  const prevStep = () => currentStep > 0 && setCurrentStep(s => s - 1);

  const stepVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      filter: "blur(4px)"
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.3, ease: "easeOut" }
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      filter: "blur(4px)",
      transition: { duration: 0.2, ease: "easeIn" }
    })
  };

  const [direction, setDirection] = useState(0);

  const goToStep = (i) => {
    setDirection(i > currentStep ? 1 : -1);
    setCurrentStep(i);
  };

  return createPortal(
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex justify-center items-center z-[1000] p-4">
      <motion.div 
        ref={modalRef}
        className="bg-white dark:bg-[#1C1F26] w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex-none px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/30">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Edit Product: {product.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep].title}</p>
          </div>
          <button 
            onClick={closeModal}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Navigation Stepper */}
        <div className="flex-none px-8 py-4 bg-white dark:bg-[#1C1F26] border-b border-gray-100 dark:border-gray-800 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-between min-w-[600px]">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                onClick={() => goToStep(i)}
                className={`flex flex-col items-center gap-2 group relative ${i <= currentStep ? 'text-blue-600' : 'text-gray-400'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  i === currentStep ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' : 
                  i < currentStep ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                }`}>
                  {i < currentStep ? <FiCheckCircle size={18} /> : step.icon}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  i === currentStep ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
                {i < STEPS.length - 1 && (
                  <div className={`absolute left-[120%] top-5 w-full h-[2px] -translate-y-1/2 ${
                    i < currentStep ? 'bg-blue-600' : 'bg-gray-100 dark:bg-gray-800'
                  }`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              {currentStep === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Product Name</span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                        placeholder="e.g. Classic Aviator"
                        required
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Category</span>
                      <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Frame Type</span>
                      <select
                        name="frameTypeId"
                        value={formData.frameTypeId}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none"
                      >
                        <option value="">Select Frame Type</option>
                        {options.frameTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 ml-1">Description</span>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={5}
                        className="mt-1 w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all text-sm outline-none resize-none"
                        placeholder="Detailed product details..."
                        required
                      />
                    </label>
                    <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700">
                       <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={formData.featured}
                          onChange={(e) => setFormData(p => ({...p, featured: e.target.checked}))}
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                      </label>
                      <div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Featured Product</span>
                        <p className="text-[10px] text-gray-500">Show this product in recommendations</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-3xl border border-blue-100 dark:border-blue-800">
                    <FiDollarSign className="text-blue-600 mb-3" size={24} />
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Base Price</span>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        className="mt-2 w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="0.00"
                      />
                    </label>
                  </div>
                  <div className="bg-purple-50/50 dark:bg-purple-900/10 p-6 rounded-3xl border border-purple-100 dark:border-purple-800">
                    <FiPackage className="text-purple-600 mb-3" size={24} />
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Initial Stock</span>
                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleInputChange}
                        className="mt-2 w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="100"
                      />
                    </label>
                  </div>
                  <div className="bg-amber-50/50 dark:bg-amber-900/10 p-6 rounded-3xl border border-amber-100 dark:border-amber-800">
                    <FiInfo className="text-amber-600 mb-3" size={24} />
                    <label className="block">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Low Stock Limit</span>
                      <input
                        type="number"
                        name="lowStockLimit"
                        value={formData.lowStockLimit}
                        onChange={handleInputChange}
                        className="mt-2 w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="5"
                      />
                    </label>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                   <div className="bg-gray-50 dark:bg-gray-800/30 p-6 rounded-3xl border border-gray-100 dark:border-gray-800">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-2">
                       <FiMaximize2 className="text-blue-500" /> Frame Dimensions (mm)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <label className="block">
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-1">Frame Width</span>
                        <input
                          type="number"
                          name="frameWidth"
                          value={formData.frameWidth}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="e.g. 140"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-1">Bridge Width</span>
                        <input
                          type="number"
                          name="bridgeWidth"
                          value={formData.bridgeWidth}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="e.g. 18"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 block mb-1">Temple Length</span>
                        <input
                          type="number"
                          name="templeLength"
                          value={formData.templeLength}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="e.g. 145"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Materials</h4>
                      <div className="space-y-4">
                        <select
                          name="frameMaterialId"
                          value={formData.frameMaterialId}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none"
                        >
                          <option value="">Frame Material</option>
                          {options.frameMaterials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                        <select
                          name="lensMaterialId"
                          value={formData.lensMaterialId}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none"
                        >
                          <option value="">Lens Material</option>
                          {options.lensMaterials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Sizes</h4>
                      <div className="flex flex-wrap gap-2">
                        {options.frameSizes.map(s => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSelectedFrameSizes(prev => 
                                prev.includes(s.id) ? prev.filter(id => id !== s.id) : [...prev, s.id]
                              );
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                              selectedFrameSizes.includes(s.id) 
                              ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' 
                              : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                            }`}
                          >
                            {s.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Colors</h4>
                    <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                      {options.frameColors.map(c => (
                         <button
                         key={c.id}
                         type="button"
                         onClick={() => {
                           setSelectedFrameColors(prev => 
                             prev.includes(c.id) ? prev.filter(id => id !== c.id) : [...prev, c.id]
                           );
                         }}
                         className={`flex items-center gap-2 p-3 rounded-2xl text-xs font-medium transition-all border ${
                           selectedFrameColors.includes(c.id) 
                           ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300' 
                           : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                         }`}
                       >
                         <div className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: c.hex_code || 'transparent' }} />
                         {c.name}
                       </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="bg-indigo-50/50 dark:bg-indigo-900/10 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-800 mb-6">
                    <p className="text-sm text-indigo-700 dark:text-indigo-300 leading-relaxed">
                      Select the lens types available for this product. You can specify an additional cost that will be added to the base price of the frame.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 pr-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                    {options.lensTypes.map(type => {
                      const selected = selectedLensTypes.find(lt => lt.typeId === type.id);
                      return (
                        <div key={type.id} className={`p-4 rounded-3xl border transition-all ${
                          selected ? 'bg-white dark:bg-gray-800 border-blue-300 dark:border-blue-800 shadow-md' : 'bg-gray-50/50 dark:bg-gray-800/20 border-gray-100 dark:border-gray-800'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <input
                                type="checkbox"
                                checked={!!selected}
                                onChange={(e) => {
                                  if (e.target.checked) setSelectedLensTypes([...selectedLensTypes, { typeId: type.id, price: "" }]);
                                  else setSelectedLensTypes(selectedLensTypes.filter(lt => lt.typeId !== type.id));
                                }}
                                className="w-5 h-5 rounded-lg border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <div>
                                <h5 className="font-bold text-gray-900 dark:text-white text-sm">{type.name}</h5>
                                <p className="text-xs text-gray-500">{type.description || 'Standard lens configuration'}</p>
                              </div>
                            </div>
                            {selected && (
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-400">+ MAD</span>
                                <input
                                  type="number"
                                  placeholder="Extra price"
                                  value={selected.price}
                                  onChange={(e) => {
                                    setSelectedLensTypes(selectedLensTypes.map(lt => 
                                      lt.typeId === type.id ? { ...lt, price: e.target.value } : lt
                                    ));
                                  }}
                                  className="w-24 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="flex flex-col items-center justify-center space-y-8 py-10">
                   <div className="relative group">
                    <div className={`w-64 h-64 rounded-[40px] border-2 border-dashed flex items-center justify-center overflow-hidden transition-all duration-500 ${
                       formData.imagePreview ? 'border-blue-500 bg-blue-50/10' : 'border-gray-300 dark:border-gray-700 hover:border-blue-400 bg-gray-50 dark:bg-gray-800/50'
                    }`}>
                      {formData.imagePreview ? (
                        <img src={formData.imagePreview} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <div className="text-center">
                          <FiImage className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={50} />
                          <p className="text-xs font-semibold text-gray-500">Drop your product photo here</p>
                        </div>
                      )}
                      <input
                        type="file"
                        onChange={handleImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept="image/*"
                      />
                    </div>
                    {formData.imagePreview && (
                      <button 
                        onClick={() => setFormData(p => ({...p, image: null, imagePreview: null}))}
                        className="absolute -top-3 -right-3 bg-red-500 text-white p-2 rounded-full shadow-xl hover:bg-red-600 transition-all scale-0 group-hover:scale-100"
                      >
                        <FiX size={16} />
                      </button>
                    )}
                   </div>
                   <div className="text-center max-w-sm">
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                        Update product image. Current image is shown above.
                      </p>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex-none px-8 py-6 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-[#1C1F26]">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
              currentStep === 0 
              ? 'opacity-0 pointer-events-none' 
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <FiChevronLeft /> Back
          </button>

          <div className="flex gap-3">
             {currentStep < STEPS.length - 1 ? (
               <button
                onClick={nextStep}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 dark:shadow-blue-900/20 transition-all active:scale-95"
               >
                 Next Step <FiChevronRight />
               </button>
             ) : (
               <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 dark:shadow-blue-900/20 transition-all disabled:opacity-50 active:scale-95"
               >
                 {loading ? 'Updating...' : 'Save Changes'} <FiCheckCircle />
               </button>
             )}
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}