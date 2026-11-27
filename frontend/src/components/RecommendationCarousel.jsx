import React, { useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { ProductCard } from './ProductCard';

export const RecommendationCarousel = ({ 
  title = "Recommended For You", 
  subtitle = "Personalized by our real-time hybrid machine learning engine", 
  recommendations = [], 
  onSelectProduct, 
  onAddToCart,
  type = "hybrid"
}) => {
  const scrollRef = useRef(null);

  if (!recommendations || recommendations.length === 0) return null;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const primaryStrategy = recommendations[0]?.strategy || "AI Engine";

  return (
    <section className="my-10 bg-linear-to-b from-indigo-50/50 via-white to-white p-6 rounded-3xl border border-indigo-100/80 shadow-xs relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Zap className="w-3 h-3" /> {primaryStrategy}
            </span>
          </div>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 shadow-xs transition cursor-pointer"
            title="Scroll Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-slate-600 hover:text-indigo-600 shadow-xs transition cursor-pointer"
            title="Scroll Right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Carousel Track */}
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-3 pt-1 scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {recommendations.map((rec, index) => (
          <div key={rec.product.id || index} className="w-64 shrink-0">
            <ProductCard
              product={rec.product}
              onSelect={(p) => {
                // Log recommendation click for CTR metrics
                if (window.__logRecClick) window.__logRecClick(p.id);
                onSelectProduct(p);
              }}
              onAddToCart={onAddToCart}
              recommendationScore={rec.score}
              recommendationStrategy={rec.strategy}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
