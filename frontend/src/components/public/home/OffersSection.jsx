import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Tag, Clock, Percent, DollarSign, ArrowRight, Sparkles } from "lucide-react";
import offerService from "../../../services/offerService";

const BASE_URL = "http://localhost:8000";

/* ── Single Offer Card ─────────────────────────────────────── */
function OfferCard({ offer, index }) {
    const product   = offer.product;
    const imageUrl  = product?.image
        ? `${BASE_URL}/storage/${product.image}`
        : null;

    const hasPercent = offer.discount_percent && offer.discount_percent > 0;
    const hasAmount  = offer.discount_amount  && offer.discount_amount  > 0;

    const discountedPrice = hasPercent && product?.price
        ? (product.price - (product.price * offer.discount_percent) / 100).toFixed(2)
        : hasAmount && product?.price
        ? (product.price - offer.discount_amount).toFixed(2)
        : null;

    const endDate = new Date(offer.end_at);
    const now     = new Date();
    const msDiff  = endDate - now;
    const daysLeft = Math.max(0, Math.floor(msDiff / (1000 * 60 * 60 * 24)));
    const hoursLeft = Math.max(0, Math.floor((msDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative flex flex-col bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 dark:border-gray-800 transition-shadow duration-300 group"
        >
            {/* Discount Badge */}
            {(hasPercent || hasAmount) && (
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {hasPercent
                        ? <><Percent size={12} /> {offer.discount_percent}% OFF</>
                        : <><DollarSign size={12} /> ${offer.discount_amount} OFF</>
                    }
                </div>
            )}

            {/* Ends soon badge */}
            {daysLeft <= 2 && (
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                    <Clock size={11} /> Ends soon!
                </div>
            )}

            {/* Product Image */}
            <div className="relative h-52 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-800 dark:to-gray-700 overflow-hidden">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product?.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Tag size={48} className="text-gray-300 dark:text-gray-600" />
                    </div>
                )}
                {/* glare overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5 gap-3">
                {/* Offer title */}
                <div className="flex items-start gap-2">
                    <Sparkles size={16} className="text-rose-500 mt-0.5 shrink-0" />
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-snug line-clamp-2">
                        {offer.title}
                    </h3>
                </div>

                {/* Product name */}
                {product?.name && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Product: <span className="font-medium text-gray-700 dark:text-gray-300">{product.name}</span>
                    </p>
                )}

                {/* Description */}
                {offer.description && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{offer.description}</p>
                )}

                {/* Pricing */}
                {product?.price && (
                    <div className="flex items-baseline gap-2 mt-auto">
                        {discountedPrice ? (
                            <>
                                <span className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">
                                    ${discountedPrice}
                                </span>
                                <span className="text-sm line-through text-gray-400">${product.price}</span>
                            </>
                        ) : (
                            <span className="text-2xl font-extrabold text-gray-800 dark:text-gray-100">
                                ${product.price}
                            </span>
                        )}
                    </div>
                )}

                {/* Countdown */}
                <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-medium">
                    <Clock size={13} />
                    {daysLeft > 0
                        ? `${daysLeft}d ${hoursLeft}h remaining`
                        : hoursLeft > 0
                        ? `${hoursLeft}h remaining`
                        : "Expires today!"}
                </div>

                {/* CTA */}
                {product?.id && (
                    <Link
                        to={`/product/${product.id}`}
                        className="flex items-center justify-center gap-2 mt-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 shadow hover:shadow-lg active:scale-95"
                    >
                        Shop This Deal <ArrowRight size={15} />
                    </Link>
                )}
            </div>
        </motion.div>
    );
}

/* ── Section ───────────────────────────────────────────────── */
export default function OffersSection() {
    const [offers, setOffers]   = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        offerService.getActive()
            .then(res => setOffers(res.data))
            .catch(err => console.error("Failed to load offers:", err))
            .finally(() => setLoading(false));
    }, []);

    if (!loading && offers.length === 0) return null;

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-rose-50 via-pink-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <div className="inline-flex items-center gap-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                        <Tag size={14} /> Limited-Time Offers
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-50 tracking-tight">
                        Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">Deals</span> For You
                    </h2>
                    <p className="mt-3 text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
                        Hand-picked promotions on our finest eyewear. Don't miss out!
                    </p>
                </motion.div>

                {/* Skeleton / Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse h-80" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {offers.slice(0, 4).map((offer, i) => (
                            <OfferCard key={offer.id} offer={offer} index={i} />
                        ))}
                    </div>
                )}

                {/* View all offers link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <Link
                        to="/offers"
                        className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold hover:underline text-sm"
                    >
                        View all offers <ArrowRight size={15} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
