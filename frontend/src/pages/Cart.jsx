import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag,
  Tag,
  Truck,
  Shield,
  ChevronRight,
  X,
  Loader2
} from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/products/ProductCard';

// Sample related products
const sampleRelatedProducts = [
  {
    id: 5,
    name: "Persol PO3007V Classic Glasses",
    price: 285.00,
    image: "/api/placeholder/300/300",
    stock: 12,
    rating: 4.6,
    gender: "Men",
    frameType: "Acetate"
  },
  {
    id: 6,
    name: "Prada PR 16WV Sunglasses",
    price: 345.00,
    discountPrice: 299.99,
    image: "/api/placeholder/300/300",
    stock: 6,
    rating: 4.9,
    gender: "Women",
    frameType: "Metal"
  },
  {
    id: 7,
    name: "Warby Parker Durand Glasses",
    price: 145.00,
    image: "/api/placeholder/300/300",
    stock: 20,
    rating: 4.4,
    gender: "Unisex",
    frameType: "Plastic"
  },
  {
    id: 8,
    name: "Oliver Peoples Gregory Peck",
    price: 395.00,
    image: "/api/placeholder/300/300",
    stock: 4,
    rating: 4.8,
    gender: "Men",
    frameType: "Horn"
  }
];

const Cart = () => {
  const { isDarkMode } = useDarkMode();
  const { 
    cartItems, 
    cartCount, 
    cartTotal, 
    isLoading,
    removeFromCart, 
    updateQuantity
  } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [showToast, setShowToast] = useState({ show: false, message: '', type: '' });
  const [isSticky, setIsSticky] = useState(false);

  // Handle scroll for sticky checkout
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate totals
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.discountPrice || item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08; // 8% tax
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    const subtotal = calculateSubtotal();
    if (appliedPromo.type === 'percentage') {
      return subtotal * (appliedPromo.value / 100);
    } else {
      return appliedPromo.value;
    }
  };

  // Quantity management
  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    updateQuantity(id, newQuantity);
    
    const item = cartItems.find(item => item.id === id);
    if (item && newQuantity > item.stock) {
      triggerNotification(`Only ${item.stock} items available in stock`, 'warning');
    }
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    removeFromCart(id);
    triggerNotification('Item removed from cart', 'success');
  };

  // Wishlist management
  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const isInWishlist = prev.includes(id);
      if (isInWishlist) {
        triggerNotification('Removed from wishlist', 'info');
        return prev.filter(itemId => itemId !== id);
      } else {
        triggerNotification('Added to wishlist ❤️', 'success');
        return [...prev, id];
      }
    });
  };

  // Move to wishlist
  const moveToWishlist = (id) => {
    toggleWishlist(id);
    handleRemoveItem(id);
  };

  // Promo code handling
  const applyPromoCode = () => {
    if (!promoCode.trim()) {
      triggerNotification('Please enter a promo code', 'warning');
      return;
    }

    // Simulate promo code validation
    const promoCodes = {
      'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
      'SAVE20': { type: 'percentage', value: 20, description: '20% off' },
      'FLAT50': { type: 'fixed', value: 50, description: '$50 off' }
    };

    const promo = promoCodes[promoCode.toUpperCase()];
    if (promo) {
      setAppliedPromo(promo);
      triggerNotification(`Promo code applied: ${promo.description}`, 'success');
      setPromoCode('');
    } else {
      triggerNotification('Invalid promo code', 'error');
    }
  };

  // Toast notification
  const triggerNotification = (message, type) => {
    setShowToast({ show: true, message, type });
    setTimeout(() => {
      setShowToast({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Skeleton loader
  const CartSkeleton = () => (
    <div className="space-y-4">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 animate-pulse">
          <div className="flex gap-4">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>
          {CartSkeleton()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Shopping Cart</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {/* Toast Notification */}
        <AnimatePresence>
          {showToast.show && (
            <div
              className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
                showToast.type === 'success' ? 'bg-green-500' :
                showToast.type === 'error' ? 'bg-red-500' :
                showToast.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
              } text-white`}
            >
              {showToast.message}
            </div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
                <ShoppingBag className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Your cart is empty
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Looks like you haven't added any glasses to your cart yet
                </p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const isInWishlist = wishlist.includes(item.id);
                const isOutOfStock = item.stock === 0;
                const hasDiscount = item.discountPrice && Number(item.discountPrice) < Number(item.price);
                const currentPrice = hasDiscount ? Number(item.discountPrice) : Number(item.price);

                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        {isOutOfStock && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">OUT OF STOCK</span>
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between start">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <span>{item.gender}</span>
                              <span>•</span>
                              <span>{item.frameType}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              {hasDiscount ? (
                                <>
                                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                    ${currentPrice.toFixed(2)}
                                  </span>
                                  <span className="text-sm text-gray-400 line-through">
                                    ${item.price.toFixed(2)}
                                  </span>
                                </>
                              ) : (
                                <span className="text-lg font-bold text-gray-900 dark:text-white">
                                  ${currentPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <button
                              onClick={() => toggleWishlist(item.id)}
                              className={`p-2 rounded-lg transition-colors ${
                                isInWishlist
                                  ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600'
                              }`}
                            >
                              <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
                            </button>
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-red-900 dark:hover:text-red-400"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        {/* Quantity and Stock */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Quantity:</span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-700 dark:hover:bg-gray-600"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="w-8 text-center font-medium text-gray-900 dark:text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                disabled={isOutOfStock}
                                className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-700 dark:hover:bg-gray-600"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-sm font-semibold text-gray-900 dark:text-white">
                              ${(currentPrice * item.quantity).toFixed(2)}
                            </div>
                            <div className={`text-xs ${
                              isOutOfStock ? 'text-red-500' : 
                              item.stock <= 5 ? 'text-orange-500' : 'text-green-500'
                            }`}>
                              {isOutOfStock ? 'Out of Stock' : 
                               item.stock <= 5 ? `Only ${item.stock} left` : 'In Stock'}
                            </div>
                          </div>
                        </div>

                        {/* Move to Wishlist Button */}
                        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                          <button
                            onClick={() => moveToWishlist(item.id)}
                            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            Move to wishlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className={`bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm sticky top-4 transition-all ${
              isSticky ? 'shadow-lg' : ''
            }`}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    ${calculateSubtotal().toFixed(2)}
                  </span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedPromo.description})</span>
                    <span className="font-medium">
                      -${calculateDiscount().toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax (8%)</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    ${calculateTax().toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo code"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <button
                    onClick={applyPromoCode}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mb-4">
                <ShoppingBag size={20} />
                Proceed to Checkout
              </button>

              {/* Security Info */}
              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-green-500" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-blue-500" />
                  <span>Free shipping on orders over $50</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {cartItems.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleRelatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={() => {}}
                  onAddToCart={() => triggerNotification('Added to cart', 'success')}
                  onToggleWishlist={(id) => toggleWishlist(id)}
                  isInWishlist={wishlist.includes(product.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
