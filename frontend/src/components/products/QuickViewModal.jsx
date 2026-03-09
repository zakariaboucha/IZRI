import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';

const QuickViewModal = ({ 
  product, 
  onClose, 
  onAddToCart, 
  onToggleWishlist, 
  isInWishlist 
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      onAddToCart();
      onClose();
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  // Mock additional images
  const additionalImages = [
    product.image,
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="flex items-center justify-center min-h-screen p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white dark:bg-gray-700 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <X size={20} className="text-gray-600 dark:text-gray-400" />
            </button>

            <div className="flex flex-col lg:flex-row">
              {/* Images Section */}
              <div className="lg:w-1/2 p-6">
                {/* Main Image */}
                <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-4">
                  <img
                    src={additionalImages[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Thumbnail Images */}
                <div className="grid grid-cols-4 gap-2">
                  {additionalImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`
                        aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden border-2 transition-all
                        ${selectedImage === index
                          ? 'border-blue-500 scale-105'
                          : 'border-transparent hover:border-gray-300 dark:hover:border-gray-500'
                        }
                      `}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info Section */}
              <div className="lg:w-1/2 p-6">
                {/* Category */}
                <div className="text-sm text-blue-600 dark:text-blue-400 font-medium uppercase tracking-wide mb-2">
                  {product.category}
                </div>

                {/* Product Name */}
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  {product.name}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        className={`
                          ${index < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300 dark:text-gray-600'
                          }
                        `}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {product.rating} (42 reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mb-6">
                  {hasDiscount ? (
                    <>
                      <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        ${(parseFloat(product.discountPrice) || 0).toFixed(2)}
                      </span>
                      <span className="text-xl text-gray-400 dark:text-gray-500 line-through">
                        ${(parseFloat(product.price) || 0).toFixed(2)}
                      </span>
                      <span className="bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
                        -{discountPercentage}%
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                      ${(parseFloat(product.price) || 0).toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Description</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {product.description || 'High-quality optical product designed for comfort and style. Perfect for everyday wear with premium materials and craftsmanship.'}
                  </p>
                </div>

                {/* Product Details */}
                <div className="mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Gender:</span>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{product.gender}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Frame Type:</span>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{product.frameType || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Color:</span>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{product.color}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Stock:</span>
                    <span className={`font-medium text-gray-800 dark:text-gray-200 ${
                      isOutOfStock ? 'text-red-500 dark:text-red-400' : 
                      product.stock <= 5 ? 'text-orange-500 dark:text-orange-400' : 'text-green-500 dark:text-green-400'
                    }`}>
                      {isOutOfStock ? 'Out of Stock' : 
                       product.stock <= 5 ? `Only ${product.stock} left` : 
                       'In Stock'}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6 space-y-2">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Truck size={16} className="mr-2 text-green-500" />
                    Free shipping on orders over $50
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Shield size={16} className="mr-2 text-blue-500" />
                    2-year warranty included
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <RotateCcw size={16} className="mr-2 text-purple-500" />
                    30-day return policy
                  </div>
                </div>

                {/* Quantity and Actions */}
                <div className="flex items-center gap-4 mb-6">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                      className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                      min="1"
                      max={product.stock}
                      className="w-16 text-center border-0 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                    />
                    <button
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 flex-1">
                    <button
                      onClick={handleAddToCart}
                      disabled={isOutOfStock}
                      className={`
                        flex-1 py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2
                        ${isOutOfStock
                          ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                        }
                      `}
                    >
                      <ShoppingCart size={18} />
                      {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                    </button>

                    <button
                      onClick={onToggleWishlist}
                      className={`
                        p-3 rounded-lg border-2 transition-all
                        ${isInWishlist
                          ? 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-500 dark:text-red-400'
                          : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-red-300 dark:hover:border-red-700 hover:text-red-500'
                        }
                      `}
                    >
                      <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
