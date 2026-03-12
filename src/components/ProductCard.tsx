import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl border border-primary/5 overflow-hidden shadow-sm hover:shadow-md transition-all"
    >
      <div className="aspect-square relative overflow-hidden bg-primary/5">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="h-8 w-8 rounded-full bg-white/90 backdrop-blur text-slate-400 hover:text-red-500 flex items-center justify-center transition-colors shadow-sm">
            <Heart size={18} />
          </button>
          {product.isNew && (
            <div className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider text-center">
              New
            </div>
          )}
          {product.onSale && (
            <div className="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider text-center">
              Sale
            </div>
          )}
        </div>
        {product.isSoldOut && (
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
            <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold text-sm uppercase tracking-widest">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-slate-900 text-base mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-slate-500 mb-2">by <span className="font-semibold text-slate-700">{product.artist}</span></p>
        
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={12} 
                fill={i < product.rating ? "currentColor" : "none"} 
                className={i < product.rating ? "fill-current" : "text-slate-300"}
              />
            ))}
          </div>
          <span className="text-[10px] text-slate-400">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-black text-slate-900">฿{product.price.toFixed(2)}</span>
            {product.onSale && product.originalPrice && (
              <span className="text-[10px] text-slate-400 line-through">฿{product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button 
            onClick={() => addToCart(product)}
            disabled={product.isSoldOut}
            className="h-10 px-4 bg-primary text-white text-sm font-bold rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
