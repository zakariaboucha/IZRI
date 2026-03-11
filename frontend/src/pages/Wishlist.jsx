import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Trash2,
  ShoppingCart,
  Star,
  Filter,
  Grid,
  List,
  ShoppingBag,
  Eye,
  Package
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import WishlistContext from '../context/WishlistProvider';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api/utils';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist, toggleWishlist } = useContext(WishlistContext);
  const { addToCart } = useCart();

  const [showToast, setShowToast] = useState({ show: false, message: '', type: '' });
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showQuickView, setShowQuickView] = useState(null);

  // Categories for filtering
  const categories = ['all', 'Aviator', 'Sport', 'Round', 'Blue Block', 'Classic'];

  // Filter items by category
  const filteredItems = selectedCategory === 'all'
    ? wishlistItems
    : wishlistItems.filter(item => item.category === selectedCategory);

  // Remove item from wishlist
  const removeItem = (id) => {
    removeFromWishlist(id);
    triggerNotification('Item removed from wishlist', 'success');
  };

  // Move to cart
  const moveToCart = (item) => {
    addToCart(item, 1);
    triggerNotification(`${item.name} added to cart 🛒`, 'success');
  };

  // Move all items to cart
  const moveAllToCart = () => {
    const inStockItems = wishlistItems.filter(item => item.stock > 0);
    if (inStockItems.length === 0) {
      triggerNotification('No items in stock to add to cart', 'warning');
      return;
    }

    inStockItems.forEach(item => addToCart(item, 1));
    triggerNotification(`${inStockItems.length} items added to cart 🛒`, 'success');
  };

  // Toast notification
  const triggerNotification = (message, type) => {
    setShowToast({ show: true, message, type });
    setTimeout(() => {
      setShowToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Quick view handler
  const handleQuickView = (product) => {
    setShowQuickView(product);
  };

  // Navigate to product
  const navigateToProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Wishlist</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>

            {wishlistItems.length > 0 && (
              <button
                onClick={moveAllToCart}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <ShoppingCart size={20} />
                Move All to Cart
              </button>
            )}
          </div>
        </div>

        {/* Toast Notification */}
        <AnimatePresence>
          {showToast.show && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${showToast.type === 'success' ? 'bg-green-500' :
                showToast.type === 'error' ? 'bg-red-500' :
                  showToast.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                } text-white`}
            >
              {showToast.message}
            </motion.div>
          )}
        </AnimatePresence>

        {wishlistItems.length === 0 ? (
          /* Empty Wishlist State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center"
          >
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Your wishlist is empty
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Save your favorite eyewear styles and come back to them anytime. Start browsing and add items you love!
              </p>
              <button
                onClick={() => navigate('/products')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
              >
                <ShoppingBag size={20} />
                Start Shopping
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Filters and Controls */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Category Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter size={20} className="text-gray-500" />
                <div className="flex gap-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg capitalize transition-colors ${selectedCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Wishlist Items */}
            {filteredItems.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
                <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No items in this category
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try selecting a different category or add more items to your wishlist
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {filteredItems.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={{ ...item, image: getImageUrl(item.image) }}
                    onQuickView={handleQuickView}
                    onAddToCart={moveToCart}
                    onToggleWishlist={toggleWishlist}
                    isInWishlist={true}
                  />
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-4 mb-12">
                {filteredItems.map((item) => {
                  const hasDiscount = item.discountPrice && Number(item.discountPrice) < Number(item.price);
                  const isOutOfStock = item.stock === 0;
                  const currentPrice = hasDiscount ? Number(item.discountPrice) : Number(item.price);

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="relative w-32 h-32 flex-shrink-0">
                          {isOutOfStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center z-10">
                              <span className="text-white text-sm font-semibold">OUT OF STOCK</span>
                            </div>
                          )}
                          <img
                            src={getImageUrl(item.image)}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg cursor-pointer"
                            onClick={() => navigateToProduct(item.id)}
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1">
                          <div className="flex justify-between start">
                            <div>
                              <h3
                                className="font-semibold text-gray-900 dark:text-white mb-1 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                                onClick={() => navigateToProduct(item.id)}
                              >
                                {item.name}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                                {item.description}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                                <span>{item.gender}</span>
                                <span>•</span>
                                <span>{item.frameType}</span>
                                <span>•</span>
                                <span>{item.category}</span>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, index) => (
                                    <Star
                                      key={index}
                                      size={14}
                                      className={`${index < Math.floor(item.rating)
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300 dark:text-gray-600'
                                        }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  ({item.rating})
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                {hasDiscount ? (
                                  <>
                                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                      ${currentPrice.toFixed(2)}
                                    </span>
                                    <span className="text-sm text-gray-400 line-through">
                                      ${item.price.toFixed(2)}
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                                    ${currentPrice.toFixed(2)}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleQuickView(item)}
                                className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
                              >
                                <Eye size={18} />
                              </button>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors dark:bg-red-900 dark:text-red-400 dark:hover:bg-red-800"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>

                          {/* Quantity and Add to Cart */}
                          <div className="flex items-center justify-end mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">

                            <div className="flex items-center gap-3">
                              <div className={`text-sm font-medium ${isOutOfStock ? 'text-red-500' :
                                item.stock <= 5 ? 'text-orange-500' : 'text-green-500'
                                }`}>
                                {isOutOfStock ? 'Out of Stock' :
                                  item.stock <= 5 ? `Only ${item.stock} left` : 'In Stock'}
                              </div>
                              <button
                                onClick={() => moveToCart(item)}
                                disabled={isOutOfStock}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${isOutOfStock
                                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                                  }`}
                              >
                                <ShoppingCart size={16} />
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}


          </>
        )}

        {/* Quick View Modal */}
        <AnimatePresence>
          {showQuickView && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowQuickView(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {showQuickView.name}
                    </h3>
                    <button
                      onClick={() => setShowQuickView(null)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <img
                      src={getImageUrl(showQuickView.image)}
                      alt={showQuickView.name}
                      className="w-full aspect-square object-cover rounded-lg"
                    />

                    <div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {showQuickView.description}
                      </p>

                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              size={16}
                              className={`${index < Math.floor(showQuickView.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 dark:text-gray-600'
                                }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          ({showQuickView.rating})
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mb-4">
                        {showQuickView.discountPrice ? (
                          <>
                            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                              ${showQuickView.discountPrice.toFixed(2)}
                            </span>
                            <span className="text-lg text-gray-400 line-through">
                              ${showQuickView.price.toFixed(2)}
                            </span>
                          </>
                        ) : (
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            ${showQuickView.price.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                        <p><strong>Gender:</strong> {showQuickView.gender}</p>
                        <p><strong>Frame Type:</strong> {showQuickView.frameType}</p>
                        <p><strong>Category:</strong> {showQuickView.category}</p>
                        <p><strong>Stock:</strong> {showQuickView.stock} units</p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            moveToCart(showQuickView);
                            setShowQuickView(null);
                          }}
                          disabled={showQuickView.stock === 0}
                          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${showQuickView.stock === 0
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                        >
                          <ShoppingCart size={20} className="inline mr-2" />
                          Add to Cart
                        </button>
                        <button
                          onClick={() => {
                            removeItem(showQuickView.id);
                            setShowQuickView(null);
                          }}
                          className="p-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors dark:bg-red-900 dark:text-red-400 dark:hover:bg-red-800"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;
