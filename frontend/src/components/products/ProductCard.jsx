import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';

const ProductCard = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isInWishlist
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!isOutOfStock) {
      onAddToCart(product);
    }
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    onQuickView(product);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div
      className={`group cursor-pointer flex flex-col h-full rounded-2xl relative overflow-hidden transition-all duration-500
        bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/50 
        shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8, rotateX: 2, rotateY: 2 }}
      initial={{ perspective: 1000 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onClick={handleCardClick}
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden flex-grow min-h-[250px] p-6 flex items-center justify-center">
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
          {hasDiscount && (
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md">
              Sale
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-gray-900/80 dark:bg-black/80 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              Out of Stock
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <motion.button
            onClick={handleToggleWishlist}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 shadow-sm
              ${isInWishlist
                ? 'bg-red-500/10 text-red-500 border border-red-500/20'
                : 'bg-white/80 dark:bg-gray-800/80 text-gray-500 border border-transparent hover:text-red-500 hover:bg-white'
              }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} className={isInWishlist ? "drop-shadow-sm" : ""} />
          </motion.button>

          <motion.button
            onClick={handleQuickView}
            className="p-2.5 rounded-full backdrop-blur-md bg-white/80 dark:bg-gray-800/80 text-gray-500 shadow-sm border border-transparent hover:text-blue-500 hover:bg-white transition-all duration-300"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
            transition={{ duration: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Eye size={18} />
          </motion.button>
        </div>

        {/* Background Decorative Glow (Optional logic based on Apple style depth) */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Product Image */}
        <motion.img
          src={
            imageError
              ? 'https://images.unsplash.com/photo-1511499767150-6f32a88e3e0e?auto=format&fit=crop&q=80&w=800'
              : product.image
          }
          alt={product.name}
          className="w-full h-auto object-contain max-h-[220px] drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)]"
          onError={() => setImageError(true)}
          animate={{
            scale: isHovered ? 1.05 : 1,
            y: isHovered ? -5 : 0
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Product Info */}
      <div className="p-6 pt-2 flex flex-col gap-3 bg-white/40 dark:bg-gray-900/40 border-t border-white/50 dark:border-gray-700/50 backdrop-blur-md">

        <div className="flex justify-between items-start gap-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight tracking-tight">
            {product.name}
          </h3>
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700">
            <Star size={12} className="text-yellow-500 fill-current mr-1" />
            <span className="text-gray-700 dark:text-gray-300">
              {product.rating?.toFixed ? product.rating.toFixed(1) : product.rating || '0.0'}
            </span>
            {typeof product.reviewsCount === 'number' && (
              <span className="ml-1 text-gray-400">
                ({product.reviewsCount})
              </span>
            )}
          </div>
        </div>

        {/* Sub Info */}
        <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <span className="bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md">{product.gender}</span>
          {product.frameType && <span className="bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md">{product.frameType}</span>}
        </div>

        {/* Price & Action */}
        <div className="mt-4 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest font-semibold mb-1">Price</span>
            <div className="flex items-center gap-2">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                    ${(parseFloat(product.discountPrice) || 0).toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ${(parseFloat(product.price) || 0).toFixed(2)}
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                  ${(parseFloat(product.price) || 0).toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <motion.button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${isOutOfStock
                ? 'bg-gray-200/50 text-gray-400 cursor-not-allowed dark:bg-gray-800/50'
                : 'bg-black text-white hover:bg-gray-800 hover:shadow-xl hover:scale-105 active:scale-95 dark:bg-white dark:text-black dark:hover:bg-gray-100'
              }`}
          >
            <ShoppingCart size={18} strokeWidth={2.5} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

