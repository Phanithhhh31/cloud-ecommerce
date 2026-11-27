import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Package, 
  ExternalLink 
} from 'lucide-react';
import { api } from '../api';

export const ProfilePage = ({ user, onSelectProduct }) => {
  const [sessionViews, setSessionViews] = useState([]);
  const [productsMap, setProductsMap] = useState({});

  useEffect(() => {
    // Load products map to render session history
    api.getProducts({ limit: 100 }).then(res => {
      const map = {};
      (res.products || []).forEach(p => { map[p.id] = p; });
      setProductsMap(map);
    });

    // Read session events
    const sid = localStorage.getItem('ecomm_session_id') || 'session-default';
    api.getRecommendations({ sessionId: sid, limit: 10 }).then(res => {
      // res.meta.activeSessionViewsCount
    });
  }, []);

  const sid = localStorage.getItem('ecomm_session_id') || 'sess-active';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center font-bold text-2xl shadow-md">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{user?.name || 'Guest User'}</h1>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                user?.role === 'admin' 
                  ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                  : 'bg-indigo-100 text-indigo-800'
              }`}>
                {user?.role === 'admin' ? 'Administrator' : 'Shopper'}
              </span>
            </div>
            <p className="text-xs text-slate-500">{user?.email || 'No email attached (Guest session)'}</p>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Active Session'}
            </p>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-mono space-y-1">
          <span className="block text-[10px] uppercase font-bold text-slate-400">Redis Session ID</span>
          <span className="block text-indigo-600 font-bold truncate max-w-[200px]">{sid}</span>
        </div>
      </div>

      {/* Grid: Saved Address & AI Interaction Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Saved Address */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <span>Saved Shipping Address</span>
          </h3>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 leading-relaxed">
            <strong className="block text-slate-900">{user?.name || 'Primary Delivery'}</strong>
            <span>{user?.address?.street || '742 Evergreen Terrace'}</span><br />
            <span>{user?.address?.city || 'Springfield'}, {user?.address?.state || 'OR'} {user?.address?.zip || '97477'}</span><br />
            <span className="text-slate-400">United States</span>
          </div>
        </div>

        {/* AI Personalization telemetry */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-3">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span>AI Personalization Profile</span>
          </h3>
          <div className="space-y-2 text-xs text-slate-600">
            <div className="p-3 rounded-xl bg-violet-50/60 border border-violet-100 flex justify-between items-center">
              <span>Collaborative Latent Factors</span>
              <span className="font-mono font-bold text-violet-700">8-dim Vector Active</span>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 flex justify-between items-center">
              <span>Real-Time Session Re-Ranking</span>
              <span className="font-mono font-bold text-indigo-700">Enabled (Redis Window)</span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex justify-between items-center">
              <span>Behavioral Tracking Consent</span>
              <span className="font-mono font-bold text-emerald-700">Active</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
