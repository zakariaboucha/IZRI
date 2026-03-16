import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown, Check, ArrowRight, ArrowLeft, Send, Star, X, Loader2 } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import Pagination from '../components/products/Pagination';
import QuickViewModal from '../components/products/QuickViewModal';
import toast from 'react-hot-toast';
import { productsAPI } from '../api/products';
import { categoriesAPI } from '../api/categories';
import { useDarkMode } from '../context/DarkModeContext';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api/utils';
import api from '../api/axios';

const Products = () => {
  const { isDarkMode } = useDarkMode();
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Get initial values from URL
  const initialGender = searchParams.get('gender');

  // Filter states
  const [filters, setFilters] = useState({
    categories: [],
    frameTypes: [],
    gender: initialGender ? [initialGender] : [],
    colors: []
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [paginationData, setPaginationData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [frameTypes, setFrameTypes] = useState([]);
  const [dbColors, setDbColors] = useState([]);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  // Filter Dropdown state
  const [activeFilterDropdown, setActiveFilterDropdown] = useState(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const filterDropdownRef = useRef(null);

  const productsPerPage = 12;

  // Best Sellers slider reference
  const sliderRef = useRef(null);

  // Sync state with URL params
  useEffect(() => {
    const gender = searchParams.get('gender');
    if (gender) {
      setFilters(prev => ({
        ...prev,
        gender: [gender]
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const [categoriesRes, frameTypesRes, colorsRes] = await Promise.all([
          categoriesAPI.getCategories(),
          productsAPI.getAttributes('frame-types'),
          productsAPI.getAttributes('frame-colors')
        ]);
        setCategories(categoriesRes || []);
        setFrameTypes(frameTypesRes || []);
        setDbColors(colorsRes || []);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };
    fetchFilterOptions();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { per_page: productsPerPage, page: currentPage };
        
        // Add filter parameters
        if (searchTerm) params.search = searchTerm;
        if (filters.categories.length > 0) params.categories = filters.categories.join(',');
        if (filters.frameTypes.length > 0) params.frame_types = filters.frameTypes.join(',');
        if (filters.gender.length > 0) params.gender = filters.gender.join(',');
        if (filters.colors.length > 0) params.colors = filters.colors.join(',');

        const response = await productsAPI.getProducts(params);

        const transformedProducts = response.data.map(product => {
          const avg = product.reviews_avg_rating;
          const numericRating =
            avg !== null && avg !== undefined
              ? Math.round(parseFloat(avg) * 10) / 10
              : (parseFloat(product.rating) || 0);

          return {
            id: product.id,
            name: product.name,
            price: parseFloat(product.price) || 0,
            discountPrice: product.discountPrice || null,
            image: getImageUrl(product.image) || '/api/placeholder/400/400',
            images: product.image ? [
              getImageUrl(product.image),
              '/api/placeholder/400/400',
              '/api/placeholder/400/400'
            ] : ['/api/placeholder/400/400'],
            category: product.category?.name || 'Uncategorized',
            rating: numericRating,
            reviewsCount: product.reviews_count || 0,
            stock: parseInt(product.stock) || 0,
            gender: product.gender || 'Unisex',
            frameType: product.frame_type?.name || 'Classic',
            color: product.frame_colors?.[0]?.name || 'Black',
            description: product.description || 'Premium optical product with advanced clarity.',
            colors: product.frame_colors?.length > 0 
              ? product.frame_colors.map(c => ({ name: c.name, hex: c.hex_code || '#000000' }))
              : [{ name: 'Black', hex: '#000000' }],
            availableSizes: product.frame_sizes?.length > 0 
              ? product.frame_sizes.map(s => s.name.toLowerCase())
              : ['medium'],
            lensTypes: product.lens_types?.length > 0 
              ? product.lens_types.map(lt => ({ name: lt.name, price: parseFloat(lt.pivot?.price) || 0 }))
              : [{ name: 'Standard', price: 0 }],
          };
        });

        setProducts(transformedProducts);
        setPaginationData({
          total: response.total,
          per_page: response.per_page,
          current_page: response.current_page,
          last_page: response.last_page
        });
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchTerm, currentPage, filters]);

  // Remove client-side filtering since we're now filtering on the server
  // useEffect(() => {
  //   let filtered = products;
  //   if (filters.categories.length > 0) {
  //     filtered = filtered.filter(product => filters.categories.includes(product.category));
  //   }
  //   filtered = filtered.filter(product => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]);
  //   if (filters.frameTypes.length > 0) {
  //     filtered = filtered.filter(product => product.frameType && filters.frameTypes.includes(product.frameType));
  //   }
  //   if (filters.gender.length > 0) {
  //     filtered = filtered.filter(product => filters.gender.includes(product.gender));
  //   }
  //   if (filters.colors.length > 0) {
  //     filtered = filtered.filter(product => filters.colors.includes(product.color));
  //   }
  //   setFilteredProducts(filtered);
  // }, [products, filters]);

  // Click outside to close filter dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close dropdown if clicking outside any filter dropdown
      const isClickInsideFilter = event.target.closest('.filter-dropdown');
      if (!isClickInsideFilter) {
        setActiveFilterDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveFilterDropdown(null);
      }
    };

    const handleScroll = () => {
      setActiveFilterDropdown(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const currentProducts = products;
  const totalPages = paginationData?.last_page || Math.ceil(products.length / productsPerPage);

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setShowQuickView(true);
  };

  const handleAddToCart = async (product, quantity = 1, options = {}) => {
    try {
      await addToCart(product, quantity, options);
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const handleToggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
    const product = products.find(p => p.id === productId);
    if (wishlist.includes(productId)) {
      toast.error(`${product?.name} removed from wishlist`);
    } else {
      toast.success(`${product?.name} added to wishlist!`);
    }
  };

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      const isSelected = prev[type].includes(value);
      return {
        ...prev,
        [type]: isSelected
          ? prev[type].filter(item => item !== value)
          : [...prev[type], value]
      };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      frameTypes: [],
      gender: [],
      colors: []
    });
    setSearchTerm('');
    setActiveFilterDropdown(null);
  };

  const handleSlide = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 350;
      sliderRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const filterOptions = {
    // loaded from API
    categories,
    gender: ['Men', 'Women', 'Unisex'],
    frameTypes: frameTypes,
    colors: dbColors
  };

  const bestSellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const featuredProduct = products.length > 0 ? products[0] : null;

  return (
    <div className="min-h-screen bg-[#FBFBFD] dark:bg-[#000000] text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-500/30">

      {/* 1️⃣ HERO PRODUCT INTRO */}
      <section className="relative w-full overflow-hidden min-h-[85vh] flex items-center justify-center pt-32 pb-12">
        <div className="absolute inset-0 z-0">
          <img 
            src="/shophero/shoppage.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          {/* Subtle animated background gradients and overlay */}
          <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-[120px]" />
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-cyan-400/20 dark:bg-cyan-600/20 blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white"
          >
            Premium Vision.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Modern Design.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl mb-12 font-medium"
          >
            Discover high-quality glasses designed for clarity, comfort, and unmatched style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 mb-20 relative z-20"
          >
            <button
              onClick={() => {
                const el = document.getElementById('grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold tracking-wide hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Shop Collection
            </button>
            <button className="px-8 py-4 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 font-semibold tracking-wide hover:bg-gray-100 dark:hover:bg-gray-900 transition-all">
              Explore New Models
            </button>
          </motion.div>


        </div>
      </section>

      {/* 2️⃣ SMART FILTER BAR (Sticky) */}
      <div className="sticky top-0 z-40 bg-white/70 dark:bg-black/70 backdrop-blur-2xl border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 relative filter-dropdown" ref={filterDropdownRef}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Search */}
            <div className="relative w-full md:w-auto md:min-w-[300px]">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search glasses..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100/80 dark:bg-gray-900/80 border-transparent rounded-xl focus:bg-white dark:focus:bg-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
              />
            </div>

            {/* Mobile Filters Toggle */}
            <div className="flex w-full md:hidden items-center justify-between">
              <div className="flex items-center text-sm font-semibold text-gray-500 dark:text-gray-400">
                <SlidersHorizontal size={16} className="mr-2" />
                Filters
              </div>
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span>Open filters</span>
                {Object.values(filters).some(filter => filter.length > 0) && (
                  <span className="ml-2 bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-200 px-2 rounded-full text-xs">
                    {Object.values(filters).reduce((acc, curr) => acc + curr.length, 0)}
                  </span>
                )}
              </button>
            </div>

            {/* Desktop Filters */}
            <div className="hidden md:flex flex-wrap items-center gap-2 sm:gap-4 w-full md:w-auto pb-2 md:pb-0">
              <div className="flex items-center text-sm font-semibold text-gray-500 dark:text-gray-400 mr-2">
                <SlidersHorizontal size={16} className="mr-2" />
                Filters
              </div>

              {Object.entries(filterOptions).map(([filterKey, options]) => (
                <div key={filterKey} className="relative inline-block text-left filter-dropdown">
                  <button
                    onClick={() => setActiveFilterDropdown(activeFilterDropdown === filterKey ? null : filterKey)}
                    className={`inline-flex items-center justify-between px-4 py-2 text-sm font-medium rounded-full transition-colors ${filters[filterKey].length > 0
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                  >
                    <span className="capitalize">{filterKey.replace(/([A-Z])/g, ' $1').trim()}</span>
                    {filters[filterKey].length > 0 && (
                      <span className="ml-1.5 bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-200 px-1.5 rounded-full text-xs">
                        {filters[filterKey].length}
                      </span>
                    )}
                    <ChevronDown size={14} className="ml-2 -mr-1" />
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {activeFilterDropdown === filterKey && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="origin-top-left absolute right-0 lg:left-0 mt-2 w-56 rounded-2xl shadow-xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl ring-1 ring-black ring-opacity-5 dark:ring-white/10 focus:outline-none z-[9999] p-2 filter-dropdown"
                        style={{ 
                          minWidth: '14rem',
                          maxWidth: '20rem'
                        }}
                      >
                        {options.map((option) => {
                          const value = ['categories', 'frameTypes', 'colors'].includes(filterKey) ? option.id : option;
                          const label = ['categories', 'frameTypes', 'colors'].includes(filterKey) ? option.name : option;
                          const isSelected = filters[filterKey].includes(value);
                          return (
                            <button
                              key={value}
                              onClick={() => toggleFilter(filterKey, value)}
                              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm flex items-center justify-between transition-colors ${isSelected
                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                            >
                              {label}
                              {isSelected && <Check size={16} />}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Clear All Filters Button */}
              {(Object.values(filters).some(filter => filter.length > 0) || searchTerm) && (
                <button
                  onClick={clearAllFilters}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                >
                  <X size={14} className="mr-2" />
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 5️⃣ FEATURED PRODUCTS SECTION (If we have products) */}
      {featuredProduct && (
        <section className="py-20 px-6 max-w-7xl mx-auto border-b border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">Featured Collection</h2>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight">The {featuredProduct.name} Series</h3>
            </div>
          </div>

          <div className="relative rounded-[2rem] overflow-hidden bg-gray-100 dark:bg-gray-900 h-[500px] flex flex-col md:flex-row group">
            <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center relative z-10 z-10">
              <span className="px-3 py-1 bg-black text-white dark:bg-white dark:text-black rounded-full text-xs font-bold uppercase tracking-wider w-max mb-6 shadow-md">
                New Arrival
              </span>
              <h4 className="text-4xl font-extrabold mb-4">{featuredProduct.name}</h4>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md">
                Experience the next generation of optical clarity. Expertly crafted for an exceptionally lightweight feel and a timeless silhouette.
              </p>
              <div className="flex items-center gap-6">
                <span className="text-3xl font-bold">${parseFloat(featuredProduct.price).toFixed(2)}</span>
                <button
                  onClick={() => handleQuickView(featuredProduct)}
                  className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  Shop Now
                </button>
              </div>
            </div>

            <div className="md:w-1/2 relative h-full flex items-center justify-center p-12 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-500/10 to-cyan-500/10 rounded-full blur-3xl scale-150 transform group-hover:scale-110 transition-transform duration-1000" />
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </section>
      )}

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            {/* Overlay */}
            <button
              className="absolute inset-0 bg-black/40"
              onClick={() => setIsMobileFiltersOpen(false)}
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-950 rounded-t-3xl shadow-2xl border-t border-gray-200 dark:border-gray-800 p-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-gray-600 dark:text-gray-300" />
                  <h3 className="text-base font-semibold">Filters</h3>
                </div>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                {Object.entries(filterOptions).map(([filterKey, options]) => (
                  <div key={filterKey} className="border border-gray-100 dark:border-gray-800 rounded-2xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold capitalize text-gray-800 dark:text-gray-100">
                        {filterKey.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      {filters[filterKey].length > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-200">
                          {filters[filterKey].length} selected
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => {
                        const value = ['categories', 'frameTypes', 'colors'].includes(filterKey) ? option.id : option;
                        const label = ['categories', 'frameTypes', 'colors'].includes(filterKey) ? option.name : option;
                        const isSelected = filters[filterKey].includes(value);
                        return (
                          <button
                            key={value}
                            onClick={() => toggleFilter(filterKey, value)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-200 border-blue-200 dark:border-blue-800'
                                : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {(Object.values(filters).some(filter => filter.length > 0) || searchTerm) && (
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={clearAllFilters}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800"
                  >
                    <X size={14} className="mr-2" />
                    Clear all
                  </button>
                  <button
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-full bg-black text-white dark:bg-white dark:text-black"
                  >
                    Show results
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3️⃣ PREMIUM PRODUCT GRID */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-32" id="grid">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Collection</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Discover frames that match your unique style.</p>
          </div>
        </div>

        <ProductGrid
          products={currentProducts}
          loading={loading}
          onQuickView={handleQuickView}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          wishlist={wishlist}
        />

        {/* Pagination & Empty States */}
        {!loading && products.length > 0 && (
          <div className="mt-16 flex justify-center">
            <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-[2rem] mt-8">
            <Search size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No glasses found</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              We couldn't find anything matching your current filters. Try adjusting your search or resetting filters to see more products.
            </p>
            <button
              onClick={clearAllFilters}
              className="mt-8 px-8 py-3 bg-black text-white dark:bg-white dark:text-black rounded-xl font-semibold hover:scale-105 transition-transform"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>

      {/* 8️⃣ PRODUCT EXPERIENCE SECTION (Immersive Lifestyle) */}
      <section className="w-full relative h-[600px] mb-20 overflow-hidden">
        <img
          src="/api/placeholder/1920/1080"
          alt="Lifestyle Experience"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center p-6">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
              See The World Differently
            </h2>
            <p className="text-xl text-white/90 mb-10 font-medium drop-shadow-md">
              Engineered with precision. Designed for life. Our lenses offer unparalleled protection and clarity in every environment.
            </p>
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold tracking-wide hover:scale-105 active:scale-95 transition-transform shadow-2xl">
              Learn About Our Lenses
            </button>
          </div>
        </div>
      </section>

      {/* 6️⃣ BEST SELLERS SLIDER */}
      {!loading && bestSellers.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Best Sellers</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Our most popular styles, loved by everyone.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => handleSlide('left')} className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <ArrowLeft size={20} />
              </button>
              <button onClick={() => handleSlide('right')} className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide hide-scrollbar w-full"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {bestSellers.map((product) => (
              <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start flex-none h-[400px]">
                <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 h-full border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center group">
                  <div className="relative w-full h-48 mb-6 bg-gray-50 dark:bg-black/20 rounded-xl flex items-center justify-center p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 filter drop-shadow-xl"
                    />
                  </div>
                  <h4 className="font-bold text-lg mb-1">{product.name}</h4>
                  <div className="flex items-center gap-1 text-yellow-500 mb-3">
                    <Star size={14} className="fill-current" />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{product.rating}</span>
                  </div>
                  <div className="mt-auto w-full flex justify-between items-center">
                    <span className="font-bold text-xl">${parseFloat(product.price).toFixed(2)}</span>
                    <button
                      onClick={() => handleQuickView(product)}
                      className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-semibold hover:scale-105 active:scale-95 transition-transform"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7️⃣ WHY OUR GLASSES */}
      <section className="py-24 bg-white dark:bg-gray-950 mt-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-16">The Optique Difference</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Premium Lenses', desc: 'Shatter-resistant with advanced optical clarity.' },
              { title: 'Lightweight Frames', desc: 'Aerospace-grade materials for all-day comfort.' },
              { title: 'Anti-Reflection', desc: 'Advanced coating to minimize glare completely.' },
              { title: 'Modern Designs', desc: 'Timeless silhouettes reimagined for today.' },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center mb-6 shadow-inner">
                  <Check size={28} className="text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9️⃣ NEWSLETTER SECTION */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-blue-950/20" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Get 10% Off Your First Pair</h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 max-w-xl mx-auto">
            Join the Optique newsletter to receive exclusive offers, early access to new collections, and style inspiration.
          </p>

          <form onSubmit={async (e) => {
            e.preventDefault();
            if (!subscribeEmail) return;
            setSubscribing(true);
            try {
                const response = await api.post('/api/newsletter/subscribe', { email: subscribeEmail });
                toast.success(response.data.message || 'Successfully subscribed! Check your email for your 10% discount.');
                setSubscribeEmail('');
            } catch (error) {
                if (error.response?.status === 429) {
                    toast.error("Rate limit exceeded. Please try again later.");
                } else {
                    toast.error(error.response?.data?.message || 'This email is already subscribed.');
                }
            } finally {
                setSubscribing(false);
            }
          }} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              value={subscribeEmail}
              onChange={(e) => setSubscribeEmail(e.target.value)}
              disabled={subscribing}
              required
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
            <button 
              type="submit" 
              disabled={subscribing}
              className="px-8 py-4 bg-black text-white dark:bg-white dark:text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl disabled:opacity-75 disabled:cursor-not-allowed"
            >
              <span>{subscribing ? 'Subscribing...' : 'Subscribe'}</span>
              {subscribing ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
            </button>
          </form>
        </div>
      </section>
      {/* Quick View Modal */}
      {showQuickView && selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          onClose={() => setShowQuickView(false)}
          onAddToCart={() => handleAddToCart(selectedProduct)}
          onToggleWishlist={() => handleToggleWishlist(selectedProduct.id)}
          isInWishlist={wishlist.includes(selectedProduct.id)}
        />
      )}
    </div>
  );
};

export default Products;
