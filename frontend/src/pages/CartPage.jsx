import React from 'react';
import { ShoppingCart, Trash2, ArrowRight, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

export const CartPage = ({ 
  cartItems = [], 
  onUpdateQty, 
  onRemoveItem, 
  onNavigateToShop, 
  onProceedToCheckout 
}) => {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% sales tax
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-10 bg-white rounded-3xl border border-slate-200 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-inner">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Your shopping cart is empty</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Explore our cloud catalog with AI personalized recommendations and find your favorite items.
        </p>
        <button
          onClick={onNavigateToShop}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md transition cursor-pointer"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shopping Cart</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {cartItems.reduce((sum, i) => sum + i.qty, 0)} items in your cart
          </p>
        </div>
        <button
          onClick={onNavigateToShop}
          className="text-xs font-medium text-slate-600 hover:text-indigo-600 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </button>
      </div>

      {/* Cart Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Items List */}
        <div className="lg:col-span-2 space-y-3">
          {cartItems.map((item) => (
            <div 
              key={item.productId}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-4 hover:border-slate-300 transition"
            >
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
              />

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  {item.product.category}
                </span>
                <h3 className="font-semibold text-sm text-slate-800 truncate" title={item.product.name}>
                  {item.product.name}
                </h3>
                <div className="text-sm font-bold text-slate-900 mt-1 font-mono">
                  ${item.product.price.toFixed(2)}
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-1">
                <button
                  onClick={() => onUpdateQty(item.productId, item.qty - 1)}
                  className="w-6 h-6 rounded bg-white shadow-2xs hover:bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700 cursor-pointer"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-slate-800">{item.qty}</span>
                <button
                  onClick={() => onUpdateQty(item.productId, item.qty + 1)}
                  className="w-6 h-6 rounded bg-white shadow-2xs hover:bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700 cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Total for item & Remove */}
              <div className="text-right pl-2">
                <div className="text-sm font-extrabold text-slate-900 font-mono">
                  ${(item.product.price * item.qty).toFixed(2)}
                </div>
                <button
                  onClick={() => onRemoveItem(item.productId)}
                  className="text-slate-400 hover:text-rose-600 transition p-1 mt-1 cursor-pointer"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <h3 className="font-bold text-base text-slate-900 pb-3 border-b border-slate-100">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-mono font-semibold text-slate-800">
                  {shipping === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Sales Tax (8%)</span>
                <span className="font-mono font-semibold text-slate-800">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
              <span className="font-bold text-sm text-slate-900">Total</span>
              <span className="font-extrabold text-xl text-indigo-600 font-mono">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Simulated Payment & AWS RDS Order Isolation</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
