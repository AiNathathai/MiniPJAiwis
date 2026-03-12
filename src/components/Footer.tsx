import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Share2, Mail, Info, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-50 border-t border-slate-200 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="size-6 font-bold" />
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Fandom Handmade</h2>
          </div>
          <p className="text-sm text-slate-500">
            The ultimate marketplace for fan-made merchandise. Support independent artists and find your new favorite piece.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Share2 size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Mail size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Info size={20} /></a>
          </div>
        </div>

        <div>
          <h5 className="font-bold mb-6">Shop</h5>
          <ul className="flex flex-col gap-3 text-sm text-slate-500">
            <li><Link to="/shop" className="hover:text-primary transition-colors">New Arrivals</Link></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Best Sellers</Link></li>
            <li><Link to="/artists" className="hover:text-primary transition-colors">Artist Directory</Link></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold mb-6">Support</h5>
          <ul className="flex flex-col gap-3 text-sm text-slate-500">
            <li><a href="#" className="hover:text-primary transition-colors">Shipping Info</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold mb-6">Newsletter</h5>
          <p className="text-sm text-slate-500 mb-4">Get updates on new artist drops and exclusive sales!</p>
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-white border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-primary"
              />
              <button className="bg-primary text-white p-2 rounded-xl hover:bg-primary/90 transition-all">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
        <p>© 2024 Fandom Handmade Shop. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary">Privacy Policy</a>
          <a href="#" className="hover:text-primary">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
