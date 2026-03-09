import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '../components/products/SearchBar';
import SortDropdown from '../components/products/SortDropdown';
import FiltersSidebar from '../components/products/FiltersSidebar';
import ProductGrid from '../components/products/ProductGrid';
import Pagination from '../components/products/Pagination';
import QuickViewModal from '../components/products/QuickViewModal';
import toast from 'react-hot-toast';
import { productsAPI } from '../api/products';
import { categoriesAPI } from '../api/categories';
import { useDarkMode } from '../context/DarkModeContext';
import { useCart } from '../context/CartContext';

const Products = () => {
  const { isDarkMode } = useDarkMode();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 1000],
    frameTypes: [],
    gender: [],
    colors: [],
    rating: 0
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [paginationData, setPaginationData] = useState(null);
  const [categories, setCategories] = useState([]);
  
  const productsPerPage = 12;

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoriesAPI.getCategories();
        setCategories(response || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          per_page: productsPerPage,
          page: currentPage
        };
        
        // Add search term if exists
        if (searchTerm) {
          params.search = searchTerm;
        }
        
        const response = await productsAPI.getProducts(params);
        
        // Transform API data to match frontend structure
        const transformedProducts = response.data.map(product => ({
          id: product.id,
          name: product.name,
          price: parseFloat(product.price) || 0,
          discountPrice: null, // Add if you have discount logic
          image: product.image || '/api/placeholder/300/300',
          category: product.category?.name || 'Uncategorized',
          rating: 4.5, // Add rating field to product if needed
          stock: parseInt(product.stock) || 0,
          gender: 'Unisex', // Add gender field to product if needed
          frameType: null, // Add frame_type field to product if needed
          color: 'Black', // Add color field to product if needed
          description: product.description
        }));
        
        setProducts(transformedProducts);
        setFilteredProducts(transformedProducts);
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
  }, [searchTerm, currentPage]);

  // Apply filters (client-side filtering for now, can be moved to server-side)
  useEffect(() => {
    let filtered = products;

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        filters.categories.includes(product.category)
      );
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Frame type filter
    if (filters.frameTypes.length > 0) {
      filtered = filtered.filter(product =>
        product.frameType && filters.frameTypes.includes(product.frameType)
      );
    }

    // Gender filter
    if (filters.gender.length > 0) {
      filtered = filtered.filter(product =>
        filters.gender.includes(product.gender)
      );
    }

    // Color filter
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product =>
        filters.colors.includes(product.color)
      );
    }

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product =>
        product.rating >= filters.rating
      );
    }

    // Sort products
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Popular - no sorting or default sorting
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filters, sortBy]);

  // Pagination - use server-side pagination if available, otherwise client-side
  const currentProducts = filteredProducts; // API already handles pagination
  const totalPages = paginationData?.last_page || Math.ceil(filteredProducts.length / productsPerPage);

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setShowQuickView(true);
  };

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product, 1);
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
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
      toast.error(`${product.name} removed from wishlist`);
    } else {
      toast.success(`${product.name} added to wishlist!`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Search and Sort Bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="w-full sm:flex-1">
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
            <div className="w-full sm:w-auto">
              <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <FiltersSidebar 
              filters={filters} 
              setFilters={setFilters}
              categories={categories}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <ProductGrid
              products={currentProducts}
              loading={loading}
              onQuickView={handleQuickView}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              wishlist={wishlist}
            />

            {/* Pagination */}
            {!loading && filteredProducts.length > 0 && (
              <div className="mt-12">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  setCurrentPage={setCurrentPage}
                />
              </div>
            )}

            {/* No Results */}
            {!loading && filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">No products found</p>
                <p className="text-gray-400 dark:text-gray-500 mt-2">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>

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
