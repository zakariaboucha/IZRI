import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import toast from 'react-hot-toast';
import { productsAPI } from '../api/products';
import { reviewsAPI } from '../api/reviews';
import { useDarkMode } from '../context/DarkModeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/userContext';
import { getImageUrl } from '../api/utils';
import {
  Heart,
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Share2,
  Check,
  ChevronDown
} from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const { isDarkMode } = useDarkMode();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });

  // Luxury UI states
  const [selectedColor, setSelectedColor] = useState('Black');
  const [selectedLens, setSelectedLens] = useState('Standard Anti-Reflective');
  const [selectedSize, setSelectedSize] = useState('Medium (52-18-140)');
  const [activeFaq, setActiveFaq] = useState(null);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  // Related products
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);

  const { scrollY } = useScroll();
  const showStickyAddToCart = useTransform(scrollY, [0, 800], [0, 1]);
  const stickyY = useTransform(showStickyAddToCart, [0, 1], [50, 0]);
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const response = await productsAPI.getProduct(id);

        if (response.success && response.product) {
          const avg = response.product.reviews_avg_rating;
          const numericRating =
            avg !== null && avg !== undefined
              ? Math.round(parseFloat(avg) * 10) / 10
              : (parseFloat(response.product.rating) || 0);

          const transformedProduct = {
            id: response.product.id,
            name: response.product.name,
            price: parseFloat(response.product.price) || 0,
            discountPrice: response.product.discountPrice || null,
            images: response.product.image ? [
              getImageUrl(response.product.image),
              '/api/placeholder/1000/1000',
              '/api/placeholder/1000/1000',
              '/api/placeholder/1000/1000'
            ] : [
              '/api/placeholder/1000/1000',
              '/api/placeholder/1000/1000',
              '/api/placeholder/1000/1000',
              '/api/placeholder/1000/1000'
            ],
            category: response.product.category?.name || 'Optical Frames',
            rating: numericRating,
            reviews: response.product.reviews_count || 0,
            stock: parseInt(response.product.stock) || 0,
            gender: response.product.gender || 'Unisex',
            description: response.product.description || 'Experience ultimate clarity and premium design. These glasses combine advanced optical engineering with a lightweight frame, perfect for both everyday wear and professional settings.',
            frameMaterial: response.product.frame_material?.name,
            lensMaterial: response.product.lens_material?.name,
            frameWidth: response.product.frame_width,
            bridgeWidth: response.product.bridge_width,
            templeLength: response.product.temple_length,
            colors: response.product.frame_colors?.length > 0 
              ? response.product.frame_colors.map(c => {
                  return { 
                    name: c.name, 
                    hex: c.hex_code || '#000000' 
                  };
                })
              : [{ name: 'Black', hex: '#000000' }],
            availableSizes: response.product.frame_sizes?.length > 0 
              ? response.product.frame_sizes.map(s => s.name.toLowerCase())
              : ['medium'],
            lensTypes: response.product.lens_types?.length > 0 
              ? response.product.lens_types.map(lt => ({ name: lt.name, price: parseFloat(lt.pivot?.price) || 0 }))
              : [{ name: 'Standard', price: 0 }],
          };

          setProduct(transformedProduct);
          if (transformedProduct.colors.length > 0) {
            setSelectedColor(transformedProduct.colors[0].name);
          }

          if (transformedProduct.lensTypes.length > 0) {
            setSelectedLens(transformedProduct.lensTypes[0].name);
          }

          const sizeMapping = {
            'small': 'Small (50-18-135)',
            'medium': 'Medium (52-18-140)',
            'large': 'Large (54-18-145)'
          };

          if (transformedProduct.availableSizes.length > 0) {
            // Pick the first available size from the database that we have a label for
            const firstSize = transformedProduct.availableSizes.find(s => sizeMapping[s]);
            if (firstSize) {
              setSelectedSize(sizeMapping[firstSize]);
            } else {
              setSelectedSize(sizeMapping['medium']);
            }
          } else {
            setSelectedSize(sizeMapping['medium']);
          }
        } else {
          toast.error('Product not found');
          navigate('/shop');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Failed to load product');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      if (!id) return;
      setReviewsLoading(true);
      try {
        const data = await reviewsAPI.getProductReviews(id);
        setReviews(data || []);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setReviewsLoading(false);
      }
    };

    const fetchRelated = async () => {
      if (!id) return;
      setRelatedLoading(true);
      try {
        const data = await productsAPI.getRelatedProducts(id);
        const mapped = (data || []).map((p) => {
          const avg = p.reviews_avg_rating;
          const numericRating =
            avg !== null && avg !== undefined
              ? Math.round(parseFloat(avg) * 10) / 10
              : (parseFloat(p.rating) || 0);
          return {
            id: p.id,
            name: p.name,
            price: parseFloat(p.price) || 0,
            image: getImageUrl(p.image),
            rating: numericRating,
            reviewsCount: p.reviews_count || 0,
          };
        });
        setRelatedProducts(mapped);
      } catch (error) {
        console.error('Error fetching related products:', error);
      } finally {
        setRelatedLoading(false);
      }
    };

    fetchProduct();
    fetchReviews();
    fetchRelated();
    window.scrollTo(0, 0);
  }, [id, navigate]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to write a review');
      navigate('/login');
      return;
    }
    if (!newReview.rating || !newReview.comment.trim()) {
      toast.error('Please add a rating and comment');
      return;
    }
    try {
      setSubmittingReview(true);
      const created = await reviewsAPI.createReview(id, {
        rating: newReview.rating,
        comment: newReview.comment.trim()
      });
      setReviews((prev) => {
        const exists = prev.find((r) => r.id === created.id);
        if (exists) {
          return prev.map((r) => (r.id === created.id ? created : r));
        }
        return [created, ...prev];
      });
      setNewReview({ rating: 5, comment: '' });
      toast.success('Thank you for your review!');
    } catch (error) {
      console.error('Error creating review:', error);
      if (error.response?.status === 401) {
        toast.error('Please login to write a review');
        navigate('/login');
      } else {
        toast.error('Failed to submit review');
      }
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleAddToCart = async () => {
    if (!product || product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    try {
      const options = {
        color: selectedColor,
        size: selectedSize.split(' ')[0], // Pass 'Small', 'Medium', or 'Large'
        lens_type: selectedLens,
        lens_extra_price: lensExtraPrice
      };
      await addToCart(product, quantity, options);
      toast.success(`${product.name} added to bag.`);
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const handleBuyNow = async () => {
    if (!product || product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    try {
      const options = {
        color: selectedColor,
        size: selectedSize.split(' ')[0],
        lens_type: selectedLens,
        lens_extra_price: lensExtraPrice
      };
      await addToCart(product, quantity, options);
      navigate('/checkout');
    } catch (error) {
      toast.error('Failed to process Buy Now');
    }
  };

  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from favorites' : 'Saved to favorites');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBFBFD] dark:bg-[#000000] flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black dark:border-white mb-4"></div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Loading Experience</p>
      </div>
    );
  }

  if (!product) return null;

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length).toFixed(1)
      : product.rating;

  const colors = product?.colors || [
    { name: 'Black', hex: '#000000' }
  ];

  const lensTypes = product?.lensTypes || [{ name: 'Standard', price: 0 }];
  const selectedLensData = lensTypes.find(lt => lt.name === selectedLens) || { price: 0 };
  const lensExtraPrice = selectedLensData.price;
  const availableSizes = product?.availableSizes || [];
  const sizes = [
    { id: 'small', label: 'Small', full: 'Small (50-18-135)' },
    { id: 'medium', label: 'Medium', full: 'Medium (52-18-140)' },
    { id: 'large', label: 'Large', full: 'Large (54-18-145)' }
  ];

  const faqs = [
    { q: "What lenses are included?", a: "Our frames come with premium single-vision polycarbonate lenses featuring standard anti-reflective, scratch-resistant, and 100% UV protection coatings for free." },
    { q: "Can I return the glasses?", a: "Yes, we offer a 30-day, no-questions-asked return policy. If you aren't completely in love with your glasses, send them back for a full refund." },
    { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days after your prescription is verified. Expedited options are available at checkout." }
  ];

  const specs = [
    { label: 'Frame Material', value: product.frameMaterial || 'Aerospace-grade Titanium' },
    { label: 'Lens Material', value: product.lensMaterial || 'High-index Polycarbonate' },
    { label: 'Gender', value: product.gender || 'Unisex' },
    { label: 'Frame Width', value: product.frameWidth ? `${product.frameWidth} mm` : '138 mm' },
    { label: 'Bridge Width', value: product.bridgeWidth ? `${product.bridgeWidth} mm` : '18 mm' },
    { label: 'Temple Length', value: product.templeLength ? `${product.templeLength} mm` : '140 mm' },
  ];

  return (
    <div className="min-h-screen bg-[#FBFBFD] dark:bg-[#000000] text-gray-900 dark:text-white font-sans selection:bg-blue-500/30">

      {/* 1️⃣ PRODUCT HERO SECTION (Split Layout) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-semibold tracking-wider uppercase text-gray-500 mb-8">
          <button onClick={() => navigate('/shop')} className="hover:text-black dark:hover:text-white transition-colors">Optical</button>
          <span>/</span>
          <button onClick={() => navigate('/shop')} className="hover:text-black dark:hover:text-white transition-colors">{product.category}</button>
          <span>/</span>
          <span className="text-black dark:text-white">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Left: Gallery */}
          <div className="w-full lg:w-3/5 lg:sticky lg:top-24 self-start">
            <div
              className="relative w-full aspect-[4/3] bg-gray-100 dark:bg-[#111111] rounded-[2rem] overflow-hidden cursor-crosshair mb-6 group"
              onMouseEnter={() => setShowZoom(true)}
              onMouseLeave={() => setShowZoom(false)}
              onMouseMove={handleImageMouseMove}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain filter drop-shadow-[0_40px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)] z-0"
                />
              </AnimatePresence>

              {/* Zoom Overlay */}
              {showZoom && (
                <div
                  className="absolute inset-0 z-20 pointer-events-none rounded-[2rem] transition-opacity duration-300"
                  style={{
                    backgroundImage: `url(${product.images[selectedImage]})`,
                    backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    backgroundSize: '250%',
                    backgroundColor: isDarkMode ? '#111' : '#f3f4f6'
                  }}
                />
              )}

              {/* 360 Badge Mock */}
              <div className="absolute bottom-6 left-6 z-30 bg-white/80 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-gray-800 dark:text-gray-200 shadow-sm flex items-center gap-2">
                <RotateCcw size={14} /> 360° View
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 transition-all duration-300 ${selectedImage === idx
                    ? 'ring-2 ring-black dark:ring-white scale-105 shadow-md'
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                >
                  <div className="absolute inset-0 bg-black/5 dark:bg-white/5" />
                  <img src={img} alt="" className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="w-full lg:w-2/5 flex flex-col pt-4">

            <div className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              New Arrival
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
              {product.name}
            </h1>

            <p className="text-xl text-gray-500 dark:text-gray-400 mb-6 font-medium">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mb-8">
              <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 px-3 py-1.5 rounded-full">
                <Star size={16} className="text-yellow-500 fill-current" />
                <span className="font-semibold text-sm">{averageRating}</span>
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 underline decoration-gray-300 underline-offset-4 cursor-pointer">
                {reviews.length > 0 ? `${reviews.length} Review${reviews.length > 1 ? 's' : ''}` : 'No reviews yet'}
              </span>
            </div>

            <div className="text-4xl font-bold tracking-tight mb-10">
              ${( (parseFloat(hasDiscount ? product.discountPrice : product.price) || 0) + lensExtraPrice ).toFixed(2)}
              {hasDiscount && (
                <span className="ml-4 text-2xl text-gray-400 line-through font-medium">
                  ${(parseFloat(product.price) || 0).toFixed(2)}
                </span>
              )}
            </div>

            <hr className="border-gray-200 dark:border-gray-800 mb-8" />

            {/* Selectors */}
            <div className="space-y-8 mb-10">
              {/* Color */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Frame Color</h3>
                  <span className="text-sm font-medium text-gray-500">{selectedColor}</span>
                </div>
                <div className="flex gap-4">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${selectedColor === color.name ? 'ring-2 ring-offset-2 ring-black dark:ring-white dark:ring-offset-black' : 'ring-1 ring-gray-200 dark:ring-gray-700'
                        }`}
                    >
                      <span className="w-10 h-10 rounded-full shadow-inner" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Lens Type */}
              <div>
                <h3 className="font-bold text-lg mb-4">Lens Type</h3>
                <div className="space-y-3">
                  {lensTypes.map((lens) => (
                    <button
                      key={lens.name}
                      onClick={() => setSelectedLens(lens.name)}
                      className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center ${selectedLens === lens.name
                        ? 'border-black dark:border-white bg-black/5 dark:bg-white/10'
                        : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                        }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{lens.name}</span>
                        {lens.price > 0 && (
                          <span className="text-sm text-blue-600 dark:text-blue-400">
                            +${lens.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {selectedLens === lens.name && <Check size={20} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Frame Size</h3>
                  <button className="text-sm font-medium text-blue-600 dark:text-blue-400 underline underline-offset-4">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {sizes.map((size) => {
                    const isAvailable = availableSizes.includes(size.id);
                    const isSelected = selectedSize === size.full;

                    return (
                      <button
                        key={size.id}
                        onClick={() => isAvailable && setSelectedSize(size.full)}
                        disabled={!isAvailable}
                        className={`py-3 text-sm font-semibold rounded-xl border-2 transition-all text-center ${
                          isSelected
                            ? 'border-black dark:border-white bg-black text-white dark:bg-white dark:text-black shadow-lg'
                            : !isAvailable
                            ? 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50'
                            : 'border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'
                        }`}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-900 rounded-2xl px-2 w-32 h-16">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-xl hover:bg-black/5 rounded-xl transition-colors">−</button>
                  <span className="font-semibold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-10 h-10 flex items-center justify-center text-xl hover:bg-black/5 rounded-xl transition-colors">+</button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 h-16 flex items-center justify-center gap-2 rounded-2xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 ${product.stock === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800'
                    : 'bg-black text-white dark:bg-white dark:text-black'
                    }`}
                >
                  <ShoppingCart size={20} />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
                </button>
                <button
                  onClick={handleToggleWishlist}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all bg-gray-100 dark:bg-gray-900 border border-transparent ${isWishlisted ? 'text-red-500 bg-red-50 dark:bg-red-900/20 border-red-500/20' : 'hover:border-gray-300 dark:hover:border-gray-700'
                    }`}
                >
                  <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
                <button 
                  onClick={handleBuyNow}
                  className="w-full h-16 rounded-2xl font-bold text-lg border-2 border-transparent bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-lg"
                >
                  Shop Now
                </button>
            </div>

            <div className="mt-8 flex flex-col gap-3 p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3 text-sm font-medium">
                <Truck size={20} className="text-gray-400" />
                <span>Free shipping on orders over $50. Arrives in 5-7 days.</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <Shield size={20} className="text-gray-400" />
                <span>Includes 2-year Optique Care+ warranty.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2️⃣ PRODUCT HIGHLIGHTS */}
      <section className="py-20 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { title: 'Lightweight', desc: 'Imperceptible on your face' },
              { title: 'Anti-Reflective', desc: 'Zero glare, full clarity' },
              { title: '100% UV', desc: 'Maximum eye protection' },
              { title: 'Premium Build', desc: 'Crafted to last a lifetime' }
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-gray-50 dark:bg-gray-900 flex items-center justify-center mb-4 shadow-inner">
                  <Check size={24} className="text-black dark:text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3️⃣ IMMERSIVE PRODUCT SECTION */}
      <section className="relative w-full h-[700px] overflow-hidden">
        <img
          src="/api/placeholder/1920/1080"
          alt="Lifestyle Experience"
          className="absolute inset-0 w-full h-full object-cover attachment-fixed"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-center pb-24 px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-2xl max-w-4xl">
            Designed for clarity.<br />Engineered for comfort.
          </h2>
        </div>
      </section>

      {/* 4️⃣ TECHNICAL SPECIFICATIONS & 8️⃣ FAQ */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Tech Specs */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10">Technical Specifications</h2>
            <div className="divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
              {specs.map((spec, i) => (
                <div key={i} className="py-5 flex justify-between items-center">
                  <span className="text-lg text-gray-500 dark:text-gray-400 font-medium">{spec.label}</span>
                  <span className="text-lg font-bold text-right pl-4">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-gray-50 dark:bg-[#111] rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center font-bold text-lg"
                  >
                    {faq.q}
                    <ChevronDown size={20} className={`transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-5 text-gray-500 dark:text-gray-400 leading-relaxed font-medium"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 7️⃣ PRODUCT EXPERIENCE SECTION */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-4">Precision Vision Technology</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">See the unseen.</h3>
              <p className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-8">
                Our advanced high-index lenses are crafted at a molecular level to reduce distortion to zero. Coupled with our industry-leading anti-reflective coating, you get unparalleled light transmission for true-to-life color and edge-to-edge sharpness.
              </p>
              <button className="font-bold text-lg px-8 py-4 bg-gray-100 dark:bg-gray-900 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
                Explore Lens Tech
              </button>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
              <img src="/api/placeholder/800/800" alt="Lens Tech" className="relative z-10 w-full h-auto drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ CUSTOMER REVIEWS */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight mb-3">Customer Reviews</h2>
            <div className="flex items-center gap-3">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={24}
                    className={idx < Math.round(averageRating) ? 'fill-current' : 'text-gray-300 dark:text-gray-700'}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold">{averageRating}</span>
              <span className="text-gray-500 dark:text-gray-400 font-medium ml-2">
                {reviews.length > 0 ? `Based on ${reviews.length} review${reviews.length > 1 ? 's' : ''}` : 'No reviews yet'}
              </span>
            </div>
          </div>
          {user ? (
            <a
              href="#write-review"
              className="px-6 py-3 border-2 border-black dark:border-white rounded-full font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Write a Review
            </a>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-3 border-2 border-black dark:border-white rounded-full font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Login to review
            </button>
          )}
        </div>

        {/* Reviews list */}
        {reviewsLoading ? (
          <p className="text-gray-500 dark:text-gray-400">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No reviews yet. Be the first to review this product.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-gray-50 dark:bg-[#111] p-8 rounded-3xl">
                <div className="flex gap-1 text-yellow-500 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      className={idx < (rev.rating || 0) ? 'fill-current' : 'text-gray-300 dark:text-gray-700'}
                    />
                  ))}
                </div>
                {rev.comment && <p className="text-lg font-bold mb-6">"{rev.comment}"</p>}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-500">
                    {(rev.user?.name || '?').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold flex items-center gap-2">
                      {rev.user?.name || 'Anonymous'} <Check size={14} className="text-green-500" />
                    </div>
                    {rev.created_at && (
                      <div className="text-sm text-gray-500">
                        {new Date(rev.created_at).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Write review form */}
        {user && (
          <div id="write-review" className="mt-16 max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">Write a review</h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setNewReview((prev) => ({ ...prev, rating: value }))}
                      className={`w-10 h-10 flex items-center justify-center rounded-full border ${
                        newReview.rating === value
                          ? 'bg-yellow-400 text-black border-yellow-500'
                          : 'border-gray-300 dark:border-gray-700 text-gray-500'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Comment</label>
                <textarea
                  rows="4"
                  className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Share your experience with this product..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold hover:scale-105 active:scale-95 transition-transform disabled:opacity-60"
              >
                {submittingReview ? 'Submitting...' : 'Submit review'}
              </button>
            </form>
          </div>
        )}
      </section>

      {/* 6️⃣ RELATED PRODUCTS */}
      <section className="py-24 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight mb-10">You might also like</h2>
          {relatedLoading ? (
            <p className="text-gray-500 dark:text-gray-400">Loading related products...</p>
          ) : relatedProducts.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No related products found.</p>
          ) : (
            <div
              className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide w-full"
              style={{ scrollbarWidth: 'none' }}
            >
              {relatedProducts.map((rp) => (
                <div key={rp.id} className="min-w-[280px] md:min-w-[320px] snap-start flex-none">
                  <div className="bg-gray-50 dark:bg-[#111] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all aspect-[4/5] flex flex-col group cursor-pointer">
                    <div className="flex-1 bg-white dark:bg-black/20 rounded-xl mb-6 flex items-center justify-center mix-blend-multiply dark:mix-blend-normal">
                      <img
                        src={rp.image}
                        alt={rp.name}
                        className="w-3/4 object-contain group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 drop-shadow-xl"
                      />
                    </div>
                    <h4 className="font-bold text-lg">{rp.name}</h4>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                      <Star size={14} className="text-yellow-500 fill-current mr-1" />
                      <span>{rp.rating?.toFixed ? rp.rating.toFixed(1) : rp.rating || '0.0'}</span>
                      {typeof rp.reviewsCount === 'number' && (
                        <span className="ml-1 text-gray-400">({rp.reviewsCount})</span>
                      )}
                    </div>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="font-bold text-xl">
                        ${(parseFloat(rp.price) || 0).toFixed(2)}
                      </span>
                      <button
                        onClick={() => navigate(`/product/${rp.id}`)}
                        className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-semibold hover:scale-105 active:scale-95 transition-transform"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>


      {/* 9️⃣ STICKY ADD TO CART BAR */}
      <motion.div
        style={{
          opacity: showStickyAddToCart,
          y: stickyY
        }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-800/50 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] pointer-events-auto pb-safe"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-900 object-cover hidden sm:block" />
            <div>
              <div className="font-bold truncate text-lg leading-none mb-1">{product.name}</div>
              <div className="text-sm font-semibold text-gray-500">{selectedColor} • {selectedSize.split(' ')[0]}</div>
            </div>
          </div>
          <div className="flex items-center gap-6 flex-shrink-0">
            <div className="text-2xl font-bold hidden sm:block">
              ${((parseFloat(hasDiscount ? product.discountPrice : product.price) || 0) + lensExtraPrice).toFixed(2)}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="px-8 py-3.5 bg-black text-white dark:bg-white dark:text-black rounded-full font-bold hover:scale-105 active:scale-95 transition-transform shadow-lg"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default ProductDetails;
