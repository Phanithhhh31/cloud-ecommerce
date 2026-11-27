import React from 'react';
import { Package, Clock, CheckCircle, Truck, ArrowRight, ShoppingBag } from 'lucide-react';

export const OrdersPage = ({ orders = [], onNavigateToShop }) => {
  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-10 bg-white rounded-3xl border border-slate-200 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-inner">
          <Package className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">No Orders Placed Yet</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          When you purchase items through our simulated checkout, your order tracking and history will appear here.
        </p>
        <button
          onClick={onNavigateToShop}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md transition cursor-pointer"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            <CheckCircle className="w-3 h-3" /> Delivered
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
            <Truck className="w-3 h-3" /> Shipped
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
            <Clock className="w-3 h-3" /> Processing
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Your Orders & History</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track package delivery, simulated receipts, and past purchases
          </p>
        </div>
        <button
          onClick={onNavigateToShop}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Shop More</span>
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div 
            key={order.id} 
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4 hover:border-slate-300 transition"
          >
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <span className="text-[11px] font-mono font-bold text-indigo-600 uppercase">
                  Order #{order.id}
                </span>
                <p className="text-xs text-slate-400">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {getStatusBadge(order.status)}
                <span className="text-base font-extrabold text-slate-900 font-mono">
                  ${(order.total || 0).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Items breakdown */}
            <div className="divide-y divide-slate-100">
              {(order.items || []).map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{item.qty} ×</span>
                    <span className="text-slate-700 font-medium">{item.name}</span>
                  </div>
                  <span className="font-mono text-slate-600 font-semibold">
                    ${((item.unitPrice || 0) * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom details */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-3xl">
              <div>
                <span className="font-semibold text-slate-700">Shipping: </span>
                <span>{order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}</span>
              </div>
              <div className="font-mono text-[11px] text-slate-400">
                Payment: {order.paymentMethod || 'Simulated Card'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
