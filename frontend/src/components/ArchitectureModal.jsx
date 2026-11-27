import React from 'react';
import { 
  X, 
  Layers, 
  Database, 
  Cpu, 
  Server, 
  Globe, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  GitBranch
} from 'lucide-react';

export const ArchitectureModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Cloud Architecture & AI Microservices</h2>
              <p className="text-xs text-slate-500 font-mono">CSA1506 Capstone Review-2 · SIMATS</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Executive Overview */}
          <div className="bg-linear-to-r from-indigo-50 to-violet-50 rounded-2xl p-5 border border-indigo-100">
            <h3 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Capstone Architecture Overview
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              This application delivers a production-ready cloud e-commerce platform divided into two modules:
              <strong className="text-indigo-900"> Module 1 (Storefront & Cloud DB)</strong> and 
              <strong className="text-indigo-900"> Module 2 (Behaviour Tracking & Hybrid AI Recommender)</strong>.
              Designed for AWS Free Tier / Container deployment with full automated fallback.
            </p>
          </div>

          {/* 4-Layer Architecture Diagram */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Target 4-Layer Cloud Stack</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              
              {/* Layer 1: Edge & Frontend */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs mb-2">
                  <Globe className="w-4 h-4" />
                  <span>Layer 1: Edge & UI</span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 flex-1">
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>React 19 + Vite</strong><br />
                    Tailwind CSS UI
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>Amazon S3</strong><br />
                    Static Web Hosting
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>AWS CloudFront</strong><br />
                    Global CDN & SSL
                  </div>
                </div>
              </div>

              {/* Layer 2: API & Microservices */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col">
                <div className="flex items-center gap-2 text-violet-600 font-bold text-xs mb-2">
                  <Server className="w-4 h-4" />
                  <span>Layer 2: Services</span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 flex-1">
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>FastAPI / Express</strong><br />
                    REST Microservice API
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>AWS ECS Fargate</strong><br />
                    Docker Container Tasks
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>JWT + bcrypt</strong><br />
                    Security & IAM Auth
                  </div>
                </div>
              </div>

              {/* Layer 3: Storage & Cache */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs mb-2">
                  <Database className="w-4 h-4" />
                  <span>Layer 3: Data</span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 flex-1">
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>Amazon RDS Postgres</strong><br />
                    ACID Orders & Users
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>Redis ElastiCache</strong><br />
                    Live 5-view session cache
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>S3 Object Store</strong><br />
                    Datasets & Artifacts
                  </div>
                </div>
              </div>

              {/* Layer 4: AI & ML Engine */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col">
                <div className="flex items-center gap-2 text-amber-600 font-bold text-xs mb-2">
                  <Cpu className="w-4 h-4" />
                  <span>Layer 4: AI Recommender</span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 flex-1">
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>PySpark ALS MLlib</strong><br />
                    Collaborative Matrix Fac
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>TF-IDF & Cosine</strong><br />
                    Content Similar Engine
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-2xs font-mono text-[11px]">
                    <strong>Real-Time Re-rank</strong><br />
                    Session Boost & CTR
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Module Breakdown Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-xs text-slate-800">
              Review-2 Module Implementation Checklist
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="p-3 flex items-start gap-3 bg-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Module 1: Storefront UI & Data Pipeline</span>
                  <p className="text-slate-500 mt-0.5">Product listing, instant search, price/category filters, product detail page, cart with persistence, checkout flow with simulated payment, order history, and bulk public dataset import.</p>
                </div>
              </div>

              <div className="p-3 flex items-start gap-3 bg-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">Module 2: AI Recommender & Behaviour Tracking</span>
                  <p className="text-slate-500 mt-0.5">Event logging (views, cart adds, purchases), 4-stage hybrid recommendation pipeline (Cold-start, TF-IDF Content-based, Collaborative ALS matrix factorisation, Real-time session re-ranking), and admin performance analytics (CTR, Precision@10, NDCG).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Scope */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600">
            <span className="font-bold text-slate-900">Slide 12 Future Scope: </span>
            Chatbot assistant, voice shopping, AR/VR product preview, and multi-cloud resilience (AWS + GCP/Azure).
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
};
