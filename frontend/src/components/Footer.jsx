import React from 'react';
import { ShoppingBag, Sparkles, Layers, ShieldCheck, Heart } from 'lucide-react';

export const Footer = ({ onOpenArchitecture }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="font-bold text-base tracking-tight">CloudCommerce</span>
              <span className="bg-indigo-500/30 text-indigo-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">AI</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Cloud-hosted web store with behavioral tracking, real-time hybrid AI recommendations, and sales analytics. Built for CSA1506 Capstone Review-2.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={onOpenArchitecture}
                className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Explore Cloud Infrastructure</span>
              </button>
            </div>
          </div>

          {/* Module 1: Storefront */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Module 1: Storefront</h4>
            <ul className="space-y-2">
              <li className="hover:text-white transition">Product Catalog & Full-Text Search</li>
              <li className="hover:text-white transition">Multi-category & Price Range Filtering</li>
              <li className="hover:text-white transition">Cart & Quantity Management</li>
              <li className="hover:text-white transition">Simulated Checkout & Order Tracking</li>
              <li className="hover:text-white transition">Public Dataset Ingestion Engine</li>
            </ul>
          </div>

          {/* Module 2: AI Recommender */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Module 2: AI Recommender</h4>
            <ul className="space-y-2">
              <li className="hover:text-white transition">User Event Logging (Views, Cart, Orders)</li>
              <li className="hover:text-white transition">TF-IDF Content Similarity ("Similar Items")</li>
              <li className="hover:text-white transition">Collaborative Matrix Factorization (ALS)</li>
              <li className="hover:text-white transition">Real-Time Active Session Re-Ranking</li>
              <li className="hover:text-white transition">Evaluation Metrics: Precision@10 & NDCG</li>
            </ul>
          </div>

          {/* Cloud & Tech Stack */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Tech Stack & Cloud</h4>
            <div className="flex flex-wrap gap-1.5">
              {['AWS S3', 'CloudFront', 'ECS Fargate', 'RDS PostgreSQL', 'Redis ElastiCache', 'PySpark ALS', 'FastAPI / Express', 'React 19', 'Tailwind CSS'].map((tech) => (
                <span key={tech} className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-[11px] font-mono">
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500">
              Compliant with slide 7 AWS security standards: JWT, bcrypt hashing, IAM role policies & encrypted storage.
            </p>
          </div>

        </div>

        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © 2026 CloudCommerce Platform. CSA1506 Capstone Review-2 (SIMATS).
          </div>
          <div className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span>for Cloud AI Recommender Research</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
