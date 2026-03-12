import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, ShieldCheck, Truck, ArrowRight, Key, BookOpen, PenTool, Pin, Sticker, Image, Package } from 'lucide-react';
import { PRODUCTS, ARTISTS } from '../constants';
import ProductCard from '../components/ProductCard';
import ArtistCard from '../components/ArtistCard';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  const categories = [
    { name: 'Keychains', icon: <Key className="text-pink-500" />, color: 'bg-pink-50' },
    { name: 'Stickers', icon: <Sticker className="text-purple-600" />, color: 'bg-purple-50' },
    { name: 'Artbooks', icon: <BookOpen className="text-primary" />, color: 'bg-primary/10' },
    { name: 'Prints & Posters', icon: <Image className="text-emerald-600" />, color: 'bg-emerald-50' },
    { name: 'Other', icon: <Package className="text-amber-600" />, color: 'bg-amber-50' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-gradient-to-br from-pink-100 via-primary/5 to-amber-50 rounded-xl p-8 md:p-16 border border-white/50 shadow-sm overflow-hidden relative">
          <div className="flex flex-col gap-8 order-2 lg:order-1 relative z-10">
            <div className="flex flex-col gap-4">
              <span className="px-3 py-1 bg-white/80 rounded-full text-xs font-bold tracking-widest uppercase text-primary w-fit border border-primary/20">
                Artist-Made Treasures
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
                Handmade <span className="text-primary italic">Fandom</span> Merch
              </h2>
              <p className="text-lg text-slate-600 max-w-md">
                Unique, high-quality fan-made items crafted with love by independent artists and creators worldwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/25 transition-all active:scale-95">
                Shop Now
              </Link>
              <Link to="/artists" className="bg-white border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
                View Artists
              </Link>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2">
            <motion.div 
              initial={{ rotate: 3, scale: 0.9, opacity: 0 }}
              animate={{ rotate: 3, scale: 1, opacity: 1 }}
              whileHover={{ rotate: 0 }}
              transition={{ duration: 0.5 }}
              className="aspect-square w-full rounded-xl bg-slate-200 overflow-hidden shadow-2xl border-8 border-white"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzF8jv9EM6RSu5cyCYJmj027P8qh8oqyrh55UkZTItdm0S8XW27KCVpDPPWfKGToNGeoZR8bAWJlofA0tOhVFQin5Fe2vgBY2W4tcBoG1ep4270jfpFcIs7B9rABmOulGiEwbO2yqzT2awTJOQmi6wNSHi2M549Z6rK6uz5VhTYqIJeMk2O7FVxkCOaThdoDRkESOMq0OELLfj4XKMGXQm9NSnrF4-m0Au3hWRHtxEhQWQl8PWYbKAubupbP7VQXZw1XK9uLGiHvE" 
                alt="Hero"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-xl border border-slate-100 hidden md:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center">
                <Palette className="text-slate-900 size-5" />
              </div>
              <div>
                <p className="text-xs font-bold">New Drop</p>
                <p className="text-[10px] text-slate-500">Sticker Packs by @ArtByLuna</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-900">Browse Categories</h3>
          <Link to="/shop" className="text-sm font-bold text-primary hover:underline">See All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <Link 
              key={i}
              to="/shop"
              className={`group flex flex-col items-center gap-4 p-6 rounded-xl ${cat.color} hover:brightness-95 border border-primary/5 transition-all cursor-pointer`}
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                {React.cloneElement(cat.icon as React.ReactElement, { size: 32 })}
              </div>
              <span className="font-bold text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Featured Products</h3>
            <p className="text-sm text-slate-500">Hand-picked goodies you'll love</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Join Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary/5 p-8 md:p-16 text-center">
          <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto">
            <h2 className="text-slate-900 text-3xl md:text-4xl font-black">Are you a creator?</h2>
            <p className="text-slate-600 text-base md:text-lg">
              We are always looking for more magic. Join our community of independent artists and share your fandom-inspired treasures with the world.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              <button className="h-12 px-8 rounded-xl bg-primary text-white text-base font-bold transition-all hover:bg-primary/90 shadow-lg shadow-primary/30">
                Apply to Join
              </button>
              <button className="h-12 px-8 rounded-xl bg-white text-slate-900 text-base font-bold border border-slate-200 transition-all hover:bg-slate-50">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
