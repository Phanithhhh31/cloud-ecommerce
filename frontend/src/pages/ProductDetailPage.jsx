import React, { useState, useEffect } from 'react';
import { 
  Star, 
  ShoppingCart, 
  ArrowLeft, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  Sparkles, 
  Tag, 
  Share2 
} from 'lucide-react';
import { RecommendationCarousel } from '../components/RecommendationCarousel';
import { api } from '../api';

export const ProductDetailPage = ({ 
  product, 
  onBack, 
  onAddToCart, 
  onSelectProduct 
}) => {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [similarRecommendations, setSimilarRecommendations] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(true);

  // Log view event to backend for behavior tracking & load TF-IDF similar products
  useEffect(() => {
    if (!product) return;
    
    // Log view event
    api.logEvent(product.id, 'view');

    // Fetch Content-based similar products
    setLoadingRecs(true);
    api.getRecommendations({ productId: product.id, type: 'similar', limit: 6 })
      .then(res => {
        setSimilarRecommendations(res.recommendations || []);
      })
      .catch(err => console.warn('Failed to load similar products', err))
      .finally(() => setLoadingRecs(false));

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product?.id]);

  if (!product) return null;

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-12">
      
      {/* Back Button */}
      <div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs">
        
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <div className="relative pt-[85%] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80";
              }}
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                Save {discount}%
              </span>
            )}
          </div>
        </div>

        {/* Product Details & Actions */}
        <div className="flex flex-col justify-between space-y-6">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-2.5 py-1 rounded-lg">
                {product.category}
              </span>
              {product.brand && (
                <span className="text-xs font-semibold text-slate-500">Brand: {product.brand}</span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(product.rating || 4.5) ? 'fill-current' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-800">{product.rating || 4.8}</span>
              <span className="text-xs text-slate-400">({product.reviewCount || 120} verified customer ratings)</span>
            </div>

            {/* Price section */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900 font-mono">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-base text-slate-400 line-through font-mono">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed pt-2">
              {product.description}
            </p>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {product.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono">
                    <Tag className="w-2.5 h-2.5 text-slate-400" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            
            <div className="flex items-center gap-4">
              {/* Quantity selector */}
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 rounded-lg bg-white shadow-2xs hover:bg-slate-100 flex items-center justify-center font-bold text-slate-700 transition cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-sm text-slate-800">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(product.stock || 10, qty + 1))}
                  className="w-8 h-8 rounded-lg bg-white shadow-2xs hover:bg-slate-100 flex items-center justify-center font-bold text-slate-700 transition cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition cursor-pointer ${
                  added 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Shopping Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-slate-500 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-indigo-600" />
                <span>Fast Free Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                <span>2-Year Warranty</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Module 2: "Customers Also Viewed" TF-IDF Content-Based Carousel */}
      <RecommendationCarousel
        title="Customers Also Viewed"
        subtitle="Content-based recommendations generated using TF-IDF text features & cosine similarity"
        recommendations={similarRecommendations}
        onSelectProduct={onSelectProduct}
        onAddToCart={onAddToCart}
        type="similar"
      />

    </div>
  );
};
