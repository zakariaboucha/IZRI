import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingCart, Star, Truck, Shield, RotateCcw, Check, ChevronDown } from 'lucide-react';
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
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedLens, setSelectedLens] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0].name);
      } else if (product.color) {
        setSelectedColor(product.color);
      }

      if (product.lensTypes && product.lensTypes.length > 0) {
        setSelectedLens(product.lensTypes[0].name);
      }

      if (product.availableSizes && product.availableSizes.length > 0) {
        const sizeMapping = {
          'small': 'Small (50-18-135)',
          'medium': 'Medium (52-18-140)',
          'large': 'Large (54-18-145)'
        };
        const firstSize = product.availableSizes[0];
        setSelectedSize(sizeMapping[firstSize] || 'Medium (52-18-140)');
      } else {
        setSelectedSize('Medium (52-18-140)');
      }
    }
  }, [product]);

  if (!product) return null;

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const isOutOfStock = product.stock === 0;

  const colors = product.colors || [{ name: product.color || 'Black', hex: '#000000' }];
  const lensTypes = product.lensTypes || [{ name: 'Standard', price: 0 }];
  const availableSizes = product.availableSizes || ['medium'];
  
  const selectedLensData = lensTypes.find(lt => lt.name === selectedLens) || { price: 0 };
  const lensExtraPrice = selectedLensData.price || 0;
  
  const sizes = [
    { id: 'small', label: 'Small', full: 'Small (50-18-135)' },
    { id: 'medium', label: 'Medium', full: 'Medium (52-18-140)' },
    { id: 'large', label: 'Large', full: 'Large (54-18-145)' }
  ];

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      const options = {
        color: selectedColor,
        size: selectedSize.split(' ')[0], 
        lens_type: selectedLens,
        lens_extra_price: lensExtraPrice
      };
      onAddToCart(product, quantity, options);
      onClose();
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const images = product.images || [product.image];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] 
            bg-white dark:bg-gray-950 border border-white/20 dark:border-gray-800 
            shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-30 p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all duration-300 shadow-sm"
          >
            <X size={20} className="text-gray-900 dark:text-white" strokeWidth={2.5} />
          </button>

          <div className="flex flex-col lg:flex-row min-h-[700px]">
            {/* Left: Interactive Gallery */}
            <div className="lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-gray-800 flex flex-col justify-center bg-gray-50 dark:bg-black/20">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full aspect-[4/3] flex items-center justify-center mb-10 relative"
              >
                <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/5 blur-[120px] rounded-full scale-75" />
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_32px_48px_rgba(0,0,0,0.4)] z-10"
                />
              </motion.div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-4 justify-center">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden transition-all duration-500 ${selectedImage === index
                        ? 'ring-2 ring-blue-600 dark:ring-blue-400 scale-110 shadow-xl'
                        : 'opacity-50 hover:opacity-100 hover:scale-105'
                        }`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Premium Selection UI */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col pt-16 lg:pt-12">
              <div className="mb-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5">
                  <Star size={16} className="text-yellow-500 fill-current" />
                  <span className="font-bold text-gray-900 dark:text-white">{product.rating}</span>
                </div>
              </div>

              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
                {product.name}
              </h2>

              <div className="text-4xl font-black text-gray-900 dark:text-white mb-8 flex items-end gap-3">
                ${( (parseFloat(hasDiscount ? product.discountPrice : product.price) || 0) + lensExtraPrice ).toFixed(2)}
                {hasDiscount && (
                  <span className="text-xl text-gray-400 line-through font-medium mb-1">
                    ${(parseFloat(product.price) || 0).toFixed(2)}
                  </span>
                )}
              </div>

              <hr className="border-gray-100 dark:border-gray-800 mb-8" />

              {/* Selection Options */}
              <div className="space-y-8 mb-10">
                {/* Color Selection */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-gray-500">Frame Color</h3>
                    <span className="text-sm font-bold">{selectedColor}</span>
                  </div>
                  <div className="flex gap-4">
                    {colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`group relative w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          selectedColor === color.name 
                            ? 'ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-4 dark:ring-offset-gray-950 scale-110' 
                            : 'hover:scale-110'
                        }`}
                      >
                        <span className="w-full h-full rounded-full border border-black/5" style={{ backgroundColor: color.hex || '#000' }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lens Type Selection */}
                <div>
                  <h3 className="font-bold uppercase tracking-wider text-xs text-gray-500 mb-4">Lens Type</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {lensTypes.slice(0, 3).map((lens) => (
                      <button
                        key={lens.name}
                        onClick={() => setSelectedLens(lens.name)}
                        className={`px-5 py-4 rounded-2xl border-2 text-left transition-all duration-300 flex justify-between items-center ${
                          selectedLens === lens.name
                            ? 'border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-400/5'
                            : 'border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-sm">{lens.name}</p>
                          {lens.price > 0 && <p className="text-xs text-blue-600 dark:text-blue-400">+${lens.price.toFixed(2)}</p>}
                        </div>
                        {selectedLens === lens.name && <Check size={18} className="text-blue-600 dark:text-blue-400" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <h3 className="font-bold uppercase tracking-wider text-xs text-gray-500 mb-4">Frame Size</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {sizes.map((size) => {
                      const isAvailable = availableSizes.includes(size.id);
                      const isSelected = selectedSize === size.full;
                      return (
                        <button
                          key={size.id}
                          disabled={!isAvailable}
                          onClick={() => setSelectedSize(size.full)}
                          className={`py-3 rounded-xl font-bold text-xs transition-all ${
                            isSelected
                              ? 'bg-gray-900 text-white dark:bg-white dark:text-black shadow-lg'
                              : !isAvailable
                              ? 'opacity-30 cursor-not-allowed border-gray-100 dark:border-gray-800 border-2'
                              : 'bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          {size.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-900 rounded-2xl px-2 w-full sm:w-32 h-14">
                  <button onClick={() => handleQuantityChange(quantity - 1)} className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-black/5 rounded-xl transition-colors">−</button>
                  <span className="font-bold">{quantity}</span>
                  <button onClick={() => handleQuantityChange(quantity + 1)} className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-black/5 rounded-xl transition-colors">+</button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="flex-1 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50"
                >
                  <ShoppingCart size={20} />
                  {isOutOfStock ? 'Sold Out' : 'Add to Bag'}
                </button>

                <button
                  onClick={onToggleWishlist}
                  className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all ${
                    isInWishlist 
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border-2 border-red-500/20' 
                      : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  <Heart size={22} fill={isInWishlist ? 'currentColor' : 'none'} />
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;

