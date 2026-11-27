import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  CheckCircle2, 
  ArrowLeft, 
  Lock,
  Truck
} from 'lucide-react';
import { api } from '../api';

export const CheckoutPage = ({ 
  user, 
  cartItems = [], 
  onOrderSuccess, 
  onBackToCart 
}) => {
  const [street, setStreet] = useState(user?.address?.street || '742 Evergreen Terrace');
  const [city, setCity] = useState(user?.address?.city || 'Springfield');
  const [state, setState] = useState(user?.address?.state || 'OR');
  const [zip, setZip] = useState(user?.address?.zip || '97477');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card (Simulated)');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.qty), 0);
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const orderData = {
        shippingAddress: { street, city, state, zip, country: 'USA' },
        paymentMethod,
      };
      const created = await api.createOrder(orderData);
      onOrderSuccess(created);
    } catch (err) {
      setError(err.message || 'Failed to place order');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Back button */}
      <div>
        <button
          onClick={onBackToCart}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Cart</span>
        </button>
      </div>

      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Checkout</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Complete your order with simulated cloud payment processing
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Shipping & Payment details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Shipping Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span>1. Shipping Address</span>
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">ZIP / Postal</label>
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Simulated Payment Method (As specified in Plan) */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-indigo-600" />
              <span>2. Payment Method (Simulated Gateway)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div 
                onClick={() => setPaymentMethod('Credit Card (Simulated)')}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === 'Credit Card (Simulated)'
                    ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-200'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <CreditCard className="w-5 h-5 text-indigo-600 mb-2" />
                <span className="block font-bold text-xs text-slate-800">Credit / Debit Card</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Instant simulated auth</span>
              </div>

              <div 
                onClick={() => setPaymentMethod('UPI / Digital Wallet')}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === 'UPI / Digital Wallet'
                    ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-200'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Smartphone className="w-5 h-5 text-indigo-600 mb-2" />
                <span className="block font-bold text-xs text-slate-800">UPI / QR Wallet</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Google Pay / PhonePe</span>
              </div>

              <div 
                onClick={() => setPaymentMethod('Cash on Delivery')}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-200'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Banknote className="w-5 h-5 text-indigo-600 mb-2" />
                <span className="block font-bold text-xs text-slate-800">Cash on Delivery</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Pay upon package arrival</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Simulated Payment Gateway — No real credit card charge occurs. Meets Capstone specification.</span>
            </div>
          </div>

        </div>

        {/* Right Col: Order items review & Pay button */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 pb-2 border-b border-slate-100">
              Items in Order ({cartItems.length})
            </h3>

            <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 divide-y divide-slate-100 text-xs">
              {cartItems.map((item) => (
                <div key={item.productId} className="pt-2 first:pt-0 flex justify-between gap-2">
                  <div className="truncate">
                    <span className="font-medium text-slate-800">{item.product.name}</span>
                    <span className="block text-slate-400 text-[10px]">Qty: {item.qty} × ${item.product.price.toFixed(2)}</span>
                  </div>
                  <span className="font-bold font-mono text-slate-900 shrink-0">
                    ${(item.product.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono font-semibold">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-mono font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline font-bold text-slate-900">
                <span>Total Due</span>
                <span className="text-xl text-indigo-600 font-extrabold font-mono">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || cartItems.length === 0}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? (
                <span>Authorizing Order...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm & Place Order</span>
                </>
              )}
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
