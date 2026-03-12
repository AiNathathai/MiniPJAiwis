import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Star, ShoppingBag, Heart, Truck, CheckCircle, Palette, Info, Minus, Plus, ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="text-primary font-bold hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-20 py-8">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap gap-2 mb-8 items-center text-sm">
        <Link className="text-slate-500 hover:text-primary transition-colors" to="/">Home</Link>
        <ChevronRight size={12} className="text-slate-400" />
        <Link className="text-slate-500 hover:text-primary transition-colors" to="/shop">{product.category}</Link>
        <ChevronRight size={12} className="text-slate-400" />
        <span className="text-primary font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square w-full rounded-xl overflow-hidden bg-slate-200 shadow-sm border border-slate-100"
          >
            <img 
              className="w-full h-full object-cover" 
              src={product.image} 
              alt={product.name}
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            <div className="aspect-square rounded-lg overflow-hidden border-2 border-primary cursor-pointer">
              <img className="w-full h-full object-cover opacity-50" src={product.image} alt="Thumbnail" referrerPolicy="no-referrer" />
            </div>
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-primary/50 cursor-pointer bg-slate-100 flex items-center justify-center">
                <Sparkles className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-start">
          <div className="mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              Handmade
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 leading-tight">
            {product.name}
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500">
              <Palette size={16} />
            </div>
            <p className="text-slate-600 font-medium">by <span className="text-slate-900 font-bold hover:text-primary transition-colors cursor-pointer">{product.artist}</span></p>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <p className="text-3xl font-black text-slate-900">฿{product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < product.rating ? "currentColor" : "none"} className={i < product.rating ? "fill-current" : "text-slate-300"} />
              ))}
              <span className="text-slate-500 text-sm ml-1 font-medium">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 mb-8">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Info size={18} className="text-primary" />
              Description
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              {product.description || "Bring a touch of magic to your collection with this unique, handmade piece. Meticulously designed and crafted with high-quality materials."}
            </p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              <li className="flex items-center gap-2 text-slate-600">
                <CheckCircle size={16} className="text-green-500" />
                High-quality Materials
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <CheckCircle size={16} className="text-green-500" />
                Artist Signed
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <CheckCircle size={16} className="text-green-500" />
                Limited Edition
              </li>
              <li className="flex items-center gap-2 text-slate-600">
                <CheckCircle size={16} className="text-green-500" />
                Eco-friendly Packaging
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Quantity</label>
              <div className="flex items-center w-fit bg-slate-100 rounded-lg p-1 border border-slate-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white transition-colors"
                >
                  <Minus size={18} />
                </button>
                <input 
                  className="w-12 text-center bg-transparent border-none focus:ring-0 font-bold" 
                  readOnly 
                  type="text" 
                  value={quantity} 
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => addToCart(product, quantity)}
                className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/25 flex items-center justify-center gap-3 transition-transform active:scale-95"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <button className="w-14 h-14 border-2 border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500/50 transition-colors">
                <Heart size={24} />
              </button>
            </div>
            <p className="text-xs text-center text-slate-500">
              <Truck size={14} className="inline-block mr-1" />
              Free shipping on orders over ฿1,000
            </p>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">More like this</h2>
            <Link to="/shop" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              View All
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <div key={p.id} className="group cursor-pointer">
                <Link to={`/product/${p.id}`}>
                  <div className="aspect-square rounded-xl bg-slate-200 mb-3 overflow-hidden relative">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src={p.image} 
                      alt={p.name}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{p.name}</h4>
                  <p className="text-slate-500 text-sm">฿{p.price.toFixed(2)}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
