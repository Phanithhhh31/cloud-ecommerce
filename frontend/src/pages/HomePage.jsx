import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Truck, 
  TrendingUp, 
  Headphones, 
  Laptop, 
  Smartphone, 
  Watch, 
  Gamepad2, 
  Home as HomeIcon,
  Layers
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { RecommendationCarousel } from '../components/RecommendationCarousel';

export const HomePage = ({ 
  products = [], 
  recommendations = [], 
  trendingProducts = [], 
  onSelectProduct, 
  onAddToCart, 
  onNavigateToShop, 
  onOpenArchitecture 
}) => {
  const categories = [
    { name: 'Audio', icon: Headphones, count: 'Over-ear & ANC buds', color: 'from-blue-500 to-indigo-600' },
    { name: 'Computing', icon: Laptop, count: 'Laptops & Keyboards', color: 'from-violet-500 to-purple-600' },
    { name: 'Smartphones', icon: Smartphone, count: 'Flagship 5G & AI', color: 'from-rose-500 to-pink-600' },
    { name: 'Wearables', icon: Watch, count: 'GPS & Smartwatches', color: 'from-emerald-500 to-teal-600' },
    { name: 'Gaming', icon: Gamepad2, count: 'Consoles & Handhelds', color: 'from-amber-500 to-orange-600' },
    { name: 'Smart Home', icon: HomeIcon, count: 'Lighting & Speakers', color: 'from-cyan-500 to-blue-600' },
  ];

  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 shadow-2xl border border-indigo-900/50">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>AI-Powered Real-Time Personalization</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Smart Cloud Commerce, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-300 via-purple-300 to-amber-200">
              Personalized In Real Time.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Experience next-generation e-commerce powered by a hybrid PySpark ALS collaborative filter, TF-IDF content similarity, and dynamic session re-ranking.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigateToShop()}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition cursor-pointer"
            >
              <span>Explore Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenArchitecture}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/15 backdrop-blur-xs flex items-center gap-2 transition cursor-pointer"
            >
              <Layers className="w-4 h-4 text-amber-300" />
              <span>Review Architecture</span>
            </button>
          </div>

          {/* Quick Metrics Badge */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-xs">
            <div>
              <span className="block text-xl font-bold text-white font-mono">0.804</span>
              <span className="text-slate-400 text-[11px]">NDCG@10 Ranking</span>
            </div>
            <div>
              <span className="block text-xl font-bold text-emerald-400 font-mono">+76.8%</span>
              <span className="text-slate-400 text-[11px]">CTR Lift over Baseline</span>
            </div>
            <div>
              <span className="block text-xl font-bold text-amber-300 font-mono">&lt; 15ms</span>
              <span className="text-slate-400 text-[11px]">Real-Time Re-Rank</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Browse by Category</h2>
            <p className="text-xs text-slate-500">Curated cloud catalog collections</p>
          </div>
          <button
            onClick={() => onNavigateToShop()}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                onClick={() => onNavigateToShop({ category: cat.name })}
                className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 rounded-xl bg-linear-to-tr ${cat.color} text-white flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xs text-slate-800 group-hover:text-indigo-600 transition">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                  {cat.count}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Module 2: AI Real-Time "Recommended for you" Carousel */}
      <RecommendationCarousel
        title="Recommended For You"
        subtitle="Dynamic hybrid recommendations updated live with your active browsing session"
        recommendations={recommendations}
        onSelectProduct={onSelectProduct}
        onAddToCart={onAddToCart}
        type="hybrid"
      />

      {/* Trending / Cold-Start Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Trending Items</h2>
              <p className="text-xs text-slate-500">Popularity baseline products based on user ratings and orders</p>
            </div>
          </div>
          <button
            onClick={() => onNavigateToShop({ sort: 'popular' })}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
          >
            <span>See More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(trendingProducts.slice(0, 4)).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-1">Session-Aware Re-Ranking</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every item you view adjusts candidate scores instantly using Redis-style session caching.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-1">PySpark ALS & TF-IDF</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Combines latent factor collaborative filtering with TF-IDF cosine similarity for high recall.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-900 mb-1">Cloud Security & Isolation</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Hardened with JWT authentication, bcrypt passwords, RDS transactions, and simulated payment security.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
