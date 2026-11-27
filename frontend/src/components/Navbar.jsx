import React from 'react';
import { 
  ShoppingBag, 
  ShoppingCart, 
  User, 
  Search, 
  Sparkles, 
  BarChart2, 
  Package, 
  Layers, 
  LogOut, 
  ShieldCheck 
} from 'lucide-react';

export const Navbar = ({ 
  user, 
  cartCount, 
  currentPage, 
  setCurrentPage, 
  onOpenAuth, 
  onLogout,
  onOpenArchitecture,
  searchQuery,
  setSearchQuery,
  onSearchSubmit
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner: SIMATS Review-2 Capstone Tag */}
      <div className="bg-linear-to-r from-indigo-900 via-indigo-800 to-slate-900 text-xs text-indigo-100 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded font-mono font-medium">CSA1506 Capstone Review-2</span>
            <span className="hidden sm:inline">Cloud E-Commerce Platform with PySpark / Scikit AI Recommendations</span>
          </div>
          <button 
            onClick={onOpenArchitecture}
            className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 transition font-medium cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>View Cloud Architecture</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-slate-900 tracking-tight">CloudCommerce</span>
                <span className="bg-violet-100 text-violet-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" /> AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">AWS & Spark Recommender</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <form onSubmit={onSearchSubmit} className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search products, brands, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:bg-white focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
              />
            </form>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setCurrentPage('home')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                currentPage === 'home' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('shop')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                currentPage === 'shop' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => setCurrentPage('orders')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                currentPage === 'orders' ? 'text-indigo-600 bg-indigo-50 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Orders
            </button>

            {/* Admin Links */}
            {user?.role === 'admin' && (
              <div className="flex items-center gap-1 pl-1 border-l border-slate-200 ml-1">
                <button
                  onClick={() => setCurrentPage('admin-analytics')}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    currentPage === 'admin-analytics' ? 'bg-amber-100 text-amber-900' : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                  }`}
                  title="Module 2: AI Recommendation & Sales Analytics"
                >
                  <BarChart2 className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">AI Analytics</span>
                </button>
                <button
                  onClick={() => setCurrentPage('admin-products')}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    currentPage === 'admin-products' ? 'bg-indigo-100 text-indigo-900' : 'text-indigo-700 bg-indigo-50 hover:bg-indigo-100'
                  }`}
                  title="Module 1: Catalog Management"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">Inventory</span>
                </button>
              </div>
            )}

            {/* Shopping Cart Button */}
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 text-slate-700 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account / Auth */}
            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 ml-1">
                <button
                  onClick={() => setCurrentPage('profile')}
                  className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    currentPage === 'profile' ? 'bg-slate-200 text-slate-900 font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <User className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
                  {user.role === 'admin' && (
                    <ShieldCheck className="w-3 h-3 text-amber-500" title="Admin Account" />
                  )}
                </button>
                <button
                  onClick={onLogout}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-md transition cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="ml-2 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition cursor-pointer"
              >
                Sign In
              </button>
            )}

          </nav>
        </div>
      </div>
    </header>
  );
};
