import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Upload, 
  Package, 
  Search, 
  Check, 
  AlertCircle, 
  X, 
  Sparkles,
  Database
} from 'lucide-react';
import { api } from '../api';

export const AdminProductsPage = ({ products = [], onRefreshProducts }) => {
  const [search, setSearch] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    description: '',
    imageUrl: '',
    stock: 50,
    brand: '',
    tags: ''
  });

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Electronics',
      price: '',
      description: '',
      imageUrl: '',
      stock: 50,
      brand: '',
      tags: ''
    });
    setEditingProduct(null);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingProduct) {
        await api.updateProduct(editingProduct.id, {
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock)
        });
        setMsg({ type: 'success', text: 'Product updated successfully' });
      } else {
        await api.createProduct({
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock)
        });
        setMsg({ type: 'success', text: 'Product created and AI models retrained' });
      }
      setIsAddOpen(false);
      resetForm();
      onRefreshProducts();
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Operation failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.deleteProduct(id);
      setMsg({ type: 'success', text: 'Product deleted' });
      onRefreshProducts();
    } catch (err) {
      setMsg({ type: 'error', text: 'Failed to delete product' });
    }
  };

  const handleEditClick = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      description: prod.description,
      imageUrl: prod.imageUrl,
      stock: prod.stock,
      brand: prod.brand || '',
      tags: (prod.tags || []).join(', ')
    });
    setIsAddOpen(true);
  };

  // Pre-built Amazon / Kaggle style public dataset for instant 1-click import
  const sampleAmazonDataset = [
    {
      name: "Kindle Paperwhite (16 GB) 6.8\" Display with Warm Light",
      category: "Computing",
      price: 149.99,
      originalPrice: 169.99,
      description: "Now with a 6.8-inch display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.",
      imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
      stock: 65,
      rating: 4.8,
      reviewCount: 4210,
      tags: ["kindle", "ereader", "amazon", "books", "portable"],
      brand: "Amazon"
    },
    {
      name: "DJI Mini 4 Pro Drone with RC 2 Controller",
      category: "Electronics",
      price: 959.00,
      originalPrice: 1049.00,
      description: "Under 249g lightweight drone with 4K/60fps HDR true vertical shooting, omnidirectional obstacle sensing, and 20km FHD video transmission.",
      imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80",
      stock: 20,
      rating: 4.9,
      reviewCount: 380,
      tags: ["drone", "dji", "camera", "4k", "aerial", "travel"],
      brand: "DJI"
    },
    {
      name: "Sony Alpha 7 IV Full-frame Mirrorless Interchangeable Lens Camera",
      category: "Electronics",
      price: 2498.00,
      originalPrice: 2698.00,
      description: "33MP full-frame Exmor R back-illuminated CMOS sensor with 8x more powerful BIONZ XR image processor. Real-time Eye AF for birds and animals.",
      imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
      stock: 14,
      rating: 4.9,
      reviewCount: 650,
      tags: ["sony", "camera", "mirrorless", "4k", "photography", "pro"],
      brand: "Sony"
    },
    {
      name: "Sonos Era 300 Spatial Audio Smart Speaker",
      category: "Audio",
      price: 449.00,
      originalPrice: 479.00,
      description: "With next-level audio that hits from every direction, Era 300 doesn't just surround you, it puts you inside Dolby Atmos spatial audio.",
      imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80",
      stock: 35,
      rating: 4.7,
      reviewCount: 290,
      tags: ["sonos", "speaker", "spatial-audio", "dolby", "smart-home"],
      brand: "Sonos"
    }
  ];

  const handleImportSample = async () => {
    setLoading(true);
    try {
      const merged = [...products, ...sampleAmazonDataset];
      await api.importDataset(merged);
      setMsg({ type: 'success', text: `Imported 4 new Amazon-style catalog items! AI models retrained.` });
      setIsImportOpen(false);
      onRefreshProducts();
    } catch (err) {
      setMsg({ type: 'error', text: 'Failed to import dataset' });
    } finally {
      setLoading(false);
    }
  };

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    (p.brand && p.brand.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Product Catalog Management</h1>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Admin (Module 1)
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Create, edit, delete products and import public e-commerce datasets
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsImportOpen(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-600" />
            <span>Dataset Ingest</span>
          </button>

          <button
            onClick={() => {
              resetForm();
              setIsAddOpen(true);
            }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {msg && (
        <div className={`p-4 rounded-2xl text-xs flex items-center gap-2 ${
          msg.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {msg.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{msg.text}</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Filter catalog products by name, brand, category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-500 shadow-2xs"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-semibold text-[10px]">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-100 shrink-0"
                      />
                      <div className="min-w-0 max-w-xs sm:max-w-md">
                        <span className="font-semibold text-slate-800 truncate block">{prod.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">ID: {prod.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-medium">
                      {prod.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">
                    ${prod.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-mono text-[11px] font-semibold ${prod.stock < 10 ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {prod.stock} units
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    ★ {prod.rating || 4.5} ({prod.reviewCount || 10})
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleEditClick(prod)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 transition cursor-pointer"
                        title="Edit Product"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(prod.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {editingProduct ? 'Edit Catalog Product' : 'Add New Product to Catalog'}
              </h3>
              <button 
                onClick={() => { setIsAddOpen(false); resetForm(); }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="pt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Price ($ USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Stock Units</label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Tags (comma separated for TF-IDF)</label>
                <input
                  type="text"
                  placeholder="wireless, premium, bluetooth"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
                >
                  {loading ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bulk Dataset Ingest Modal */}
      {isImportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-base text-slate-900">Public Dataset Ingestion Engine</h3>
              </div>
              <button onClick={() => setIsImportOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              As required by Module 1, you can import public e-commerce datasets (Amazon Reviews / RetailRocket schemas). 
              Click below to immediately ingest 4 high-demand Amazon electronics products and retrain the recommendation vectors.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700 space-y-1">
              <div>• Kindle Paperwhite (Computing)</div>
              <div>• DJI Mini 4 Pro Drone (Electronics)</div>
              <div>• Sony Alpha 7 IV (Cameras)</div>
              <div>• Sonos Era 300 (Audio)</div>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setIsImportOpen(false)}
                className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImportSample}
                disabled={loading}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{loading ? 'Ingesting Dataset...' : 'Import 4 Items & Retrain'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
