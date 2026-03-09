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
  const discountPercentage = hasDiscount 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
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
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={handleCardClick}
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700 aspect-square">
        {/* Sale Badge */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
            -{discountPercentage}%
          </div>
        )}

        {/* Out of Stock Badge */}
        {isOutOfStock && (
          <div className="absolute top-2 left-2 z-10 bg-gray-800 dark:bg-gray-900 text-white px-2 py-1 rounded-md text-sm font-semibold">
            Out of Stock
          </div>
        )}

        {/* Wishlist Button */}
        <motion.button
          onClick={handleToggleWishlist}
          className={`absolute top-2 right-2 z-10 p-2 rounded-full transition-colors ${
            isInWishlist 
              ? 'bg-red-500 text-white' 
              : 'bg-white text-gray-600 hover:text-red-500'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Quick View Button - Appears on Hover */}
        <motion.button
          onClick={handleQuickView}
          className="absolute top-12 right-2 z-10 p-2 bg-white rounded-full text-gray-600 hover:text-blue-500 transition-colors"
          initial={{ opacity: 0, x: 20 }}
          animate={{ 
            opacity: isHovered ? 1 : 0, 
            x: isHovered ? 0 : 20 
          }}
          transition={{ duration: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Eye size={18} />
        </motion.button>

        {/* Product Image */}
        <motion.img
          src={imageError ? '/api/placeholder/300/300' : product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
          animate={{ 
            scale: isHovered ? 1.1 : 1 
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Add to Cart Button - Appears on Hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: isHovered ? 1 : 0, 
            y: isHovered ? 0 : 20 
          }}
          transition={{ duration: 0.2 }}
        >
          <motion.button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full py-2 px-4 rounded-md font-semibold transition-colors flex items-center justify-center gap-2 ${
              isOutOfStock
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
            whileHover={!isOutOfStock ? { scale: 1.05 } : {}}
            whileTap={!isOutOfStock ? { scale: 0.95 } : {}}
          >
            <ShoppingCart size={18} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </motion.button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={16}
                className={`${
                  index < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
            ({product.rating})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-2">
          {hasDiscount ? (
            <>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                ${(parseFloat(product.discountPrice) || 0).toFixed(2)}
              </span>
              <span className="text-sm text-gray-400 dark:text-gray-500 line-through">
                ${(parseFloat(product.price) || 0).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-xl font-bold text-gray-800 dark:text-gray-200">
              ${(parseFloat(product.price) || 0).toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="text-sm">
          {isOutOfStock ? (
            <span className="text-red-500 dark:text-red-400 font-medium">Out of Stock</span>
          ) : product.stock <= 5 ? (
            <span className="text-orange-500 dark:text-orange-400 font-medium">Only {product.stock} left</span>
          ) : (
            <span className="text-green-500 dark:text-green-400 font-medium">In Stock</span>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>{product.gender}</span>
          {product.frameType && <span>{product.frameType}</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
