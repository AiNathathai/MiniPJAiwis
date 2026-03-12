import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Grid, List, Search, X } from 'lucide-react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [priceRange, setPriceRange] = useState(100);

  const categories = [
    'All Products', 'Keychains', 'Stickers', 'Artbooks', 'Prints & Posters', 'Other'
  ];

  const filteredProducts = PRODUCTS.filter(p => 
    (selectedCategory === 'All Products' || p.category === selectedCategory) &&
    p.price <= priceRange
  );

  return (
    <main className="flex-1 flex flex-col md:flex-row max-w-[1440px] mx-auto w-full px-4 md:px-10 py-8 gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 flex flex-col gap-8">
        <div className="flex flex-col gap-6 p-6 bg-white rounded-xl border border-primary/5 shadow-sm">
          <div>
            <h3 className="text-slate-900 text-base font-bold mb-4">Categories</h3>
            <div className="flex flex-col gap-1">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat 
                    ? "bg-primary text-white" 
                    : "text-slate-600 hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-primary/5 pt-6">
            <h3 className="text-slate-900 text-base font-bold mb-4">Price Range</h3>
            <div className="flex flex-col gap-4">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-2 bg-primary/20 rounded-lg appearance-none cursor-pointer accent-primary" 
              />
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>฿0</span>
                <span>฿{priceRange}+</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => { setSelectedCategory('All Products'); setPriceRange(100); }}
            className="w-full py-3 px-4 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl text-sm font-bold transition-all mt-4"
          >
            Clear All Filters
          </button>
        </div>

        <div className="bg-primary/20 p-6 rounded-xl relative overflow-hidden group">
          <div className="relative z-10">
            <h4 className="text-primary font-bold text-lg mb-2">New Season Sale!</h4>
            <p className="text-primary/80 text-xs mb-4">Get up to 30% off on all sticker packs this week.</p>
            <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg">Shop Sale</button>
          </div>
        </div>
      </aside>

      {/* Main Content Grid */}
      <section className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <nav className="flex items-center gap-2 text-sm text-slate-400 mb-2">
              <Link to="/" className="hover:text-primary">Home</Link>
              <ChevronRight size={14} />
              <span className="text-slate-600 font-medium">Shop All</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Shop All Treasures</h1>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:flex-none">
              <select className="w-full bg-white border border-primary/10 rounded-xl px-4 py-2 text-sm text-slate-600 focus:ring-primary/20 focus:border-primary">
                <option>Sort: Recently Added</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Best Sellers</option>
              </select>
            </div>
            <div className="flex border border-primary/10 rounded-xl overflow-hidden bg-white">
              <button className="p-2 bg-primary/10 text-primary"><Grid size={20} /></button>
              <button className="p-2 text-slate-400"><List size={20} /></button>
            </div>
          </div>
        </div>

        {/* Active Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-xs font-bold text-primary flex items-center gap-2">
            {selectedCategory} <X size={12} className="cursor-pointer" onClick={() => setSelectedCategory('All Products')} />
          </span>
          {priceRange < 100 && (
            <span className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-full text-xs font-bold text-primary flex items-center gap-2">
              Under ฿{priceRange} <X size={12} className="cursor-pointer" onClick={() => setPriceRange(100)} />
            </span>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Search size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium">No treasures found matching your filters.</p>
            <button 
              onClick={() => { setSelectedCategory('All Products'); setPriceRange(100); }}
              className="mt-4 text-primary font-bold hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Shop;
