import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';

const ProductGrid = ({
  products,
  loading,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlist
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return null; // Let parent handle no results message
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(300px,auto)]"
    >
      {products.map((product, index) => {
        // Create bento variations based on index
        let spanClasses = "col-span-1 row-span-1";

        // Every 5th item is large (2x2)
        if (index % 5 === 0) {
          spanClasses = "md:col-span-2 md:row-span-2";
        }
        // Every 7th item is wide (2x1)
        else if (index % 7 === 0) {
          spanClasses = "md:col-span-2 row-span-1";
        }
        // Every 3rd item is tall (1x2)
        else if (index % 3 === 0) {
          spanClasses = "row-span-2";
        }

        return (
          <motion.div
            key={product.id}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className={`h-full ${spanClasses}`}
          >
            <ProductCard
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={wishlist.includes(product.id)}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default ProductGrid;
