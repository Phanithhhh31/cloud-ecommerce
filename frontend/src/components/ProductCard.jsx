import React from 'react';
import { Star, ShoppingCart, Sparkles, Check } from 'lucide-react';

export const ProductCard = ({ 
  product, 
  onSelect, 
  onAddToCart, 
  recommendationScore, 
  recommendationStrategy 
}) => {
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="group relative bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* AI Recommendation Badge if present */}
      {recommendationStrategy && (
        <div className="absolute top-3 left-3 z-10 bg-linear-to-r from-violet-600 to-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 backdrop-blur-xs">
          <Sparkles className="w-2.5 h-2.5" />
          <span>{recommendationStrategy.includes('Real-Time') ? 'Live Match' : 'AI Pick'}</span>
          {recommendationScore && (
            <span className="opacity-90 ml-0.5">({Math.min(99, Math.round(recommendationScore * 100))}%)</span>
          )}
        </div>
      )}

      {/* Discount Badge */}
      {discount > 0 && !recommendationStrategy && (
        <div className="absolute top-3 left-3 z-10 bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-xs">
          Save {discount}%
        </div>
      )}

      {/* Product Image */}
      <div 
        onClick={() => onSelect(product)}
        className="relative pt-[85%] w-full bg-slate-100 overflow-hidden cursor-pointer"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80";
          }}
        />
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span className="font-semibold text-indigo-600 uppercase tracking-wider text-[10px]">
            {product.category}
          </span>
          {product.brand && (
            <span className="text-slate-400 font-medium">{product.brand}</span>
          )}
        </div>

        <h3 
          onClick={() => onSelect(product)}
          className="font-semibold text-sm text-slate-800 line-clamp-2 hover:text-indigo-600 cursor-pointer transition mb-1.5 flex-1"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-xs font-bold text-slate-700">{product.rating || 4.5}</span>
          <span className="text-[11px] text-slate-400">({product.reviewCount || 10})</span>
        </div>

        {/* Price and Cart Button */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-emerald-600 font-medium">In Stock ({product.stock})</p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="p-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl shadow-xs hover:shadow-md transition cursor-pointer"
            title="Add to Cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
