import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { getImageUrl } from '../../api/utils';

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

  const additionalImages = [
    getImageUrl(product.image),
    '/api/placeholder/400/400',
    '/api/placeholder/400/400',
    '/api/placeholder/400/400'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-[2rem] 
            bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border border-white/50 dark:border-gray-700/50 
            shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-2.5 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 rounded-full transition-colors backdrop-blur-md"
          >
            <X size={20} className="text-gray-700 dark:text-gray-300" strokeWidth={2.5} />
          </button>

          <div className="flex flex-col lg:flex-row min-h-[600px]">
            {/* Images Section */}
            <div className="lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-black/5 dark:border-white/5 flex flex-col justify-center bg-gradient-to-br from-transparent to-black/5 dark:to-white/5">
              {/* Main Image */}
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full aspect-square flex items-center justify-center mb-10 relative"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent dark:from-white/10 blur-3xl opacity-50 rounded-full scale-75" />
                <img
                  src={additionalImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)] z-10"
                />
              </motion.div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-4 justify-center">
                {additionalImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-16 h-16 rounded-2xl overflow-hidden transition-all duration-300 ${selectedImage === index
                      ? 'ring-2 ring-black dark:ring-white scale-110 shadow-lg'
                      : 'hover:scale-105 opacity-60 hover:opacity-100'
                      }`}
                  >
                    <div className="absolute inset-0 bg-black/5 dark:bg-white/5" />
                    <img src={image} alt="" className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details Section */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">

              <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
                <span>{product.category}</span>
                {hasDiscount && <span className="text-blue-500">Sale</span>}
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
                {product.name}
              </h2>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 px-3 py-1.5 rounded-full">
                  <Star size={16} className="text-yellow-500 fill-current" />
                  <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">{product.rating}</span>
                </div>
                {isOutOfStock ? (
                  <span className="text-red-500 font-semibold text-sm">Out of Stock</span>
                ) : (
                  <span className="text-green-600 dark:text-green-400 font-medium text-sm">In Stock • Ready to ship</span>
                )}
              </div>

              {/* Price */}
              <div className="flex items-end gap-3 mb-8">
                <span className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                  ${(parseFloat(hasDiscount ? product.discountPrice : product.price) || 0).toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-xl text-gray-400 line-through mb-1">
                    ${(parseFloat(product.price) || 0).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                {product.description || 'Experience ultimate clarity and premium design. These glasses combine advanced optical engineering with a lightweight frame, perfect for both everyday wear and professional settings.'}
              </p>

              {/* Features Summary */}
              <div className="grid grid-cols-2 gap-4 mb-10 text-sm font-medium text-gray-700 dark:text-gray-300">
                <div className="flex flex-col gap-1 p-4 rounded-2xl bg-black/5 dark:bg-white/5">
                  <span className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">Gender</span>
                  <span>{product.gender}</span>
                </div>
                <div className="flex flex-col gap-1 p-4 rounded-2xl bg-black/5 dark:bg-white/5">
                  <span className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">Color</span>
                  <span>{product.color}</span>
                </div>
              </div>

              {/* Quantity & Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center justify-between bg-black/5 dark:bg-white/5 rounded-2xl px-2 w-full sm:w-32 h-14">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center text-xl hover:bg-black/10 dark:hover:bg-white/10 rounded-xl transition-colors disabled:opacity-30"
                  >−</button>
                  <span className="font-semibold">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= product.stock}
                    className="w-10 h-10 flex items-center justify-center text-xl hover:bg-black/10 dark:hover:bg-white/10 rounded-xl transition-colors disabled:opacity-30"
                  >+</button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 h-14 rounded-2xl flex items-center justify-center gap-3 font-semibold text-lg transition-all duration-300 ${isOutOfStock
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-800'
                    : 'bg-black text-white hover:scale-[1.02] active:scale-[0.98] shadow-xl hover:shadow-2xl dark:bg-white dark:text-black'
                    }`}
                >
                  <ShoppingCart size={22} className={isOutOfStock ? "" : "dark:text-black"} />
                  {isOutOfStock ? 'Sold Out' : 'Add to Bag'}
                </button>

                <button
                  onClick={onToggleWishlist}
                  className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isInWishlist
                    ? 'bg-red-50 dark:bg-red-500/10 text-red-500 border-2 border-red-500/20'
                    : 'bg-black/5 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-black/10 dark:hover:bg-white/10'
                    }`}
                >
                  <Heart size={24} fill={isInWishlist ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Value Props */}
              <div className="flex flex-wrap gap-4 pt-6 border-t border-black/5 dark:border-white/5">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Truck size={18} className="text-gray-700 dark:text-gray-300" />
                  <span>Free Returns</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Shield size={18} className="text-gray-700 dark:text-gray-300" />
                  <span>2-Year Warranty</span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
