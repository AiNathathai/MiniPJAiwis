import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ShoppingBag, User, Search, Menu, LogOut, Settings, Heart } from 'lucide-react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop All', path: '/shop' },
    { name: 'Artists', path: '/artists' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md px-6 md:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-primary">
            <Sparkles className="size-8 font-bold" />
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              Fandom <span className="text-primary">Handmade</span>
            </h1>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-primary",
                  location.pathname === link.path ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-4 max-w-md">
          <div className="relative flex-1 hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
            <input
              type="text"
              placeholder="Search treasures..."
              className="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50"
            />
          </div>
          
          <Link 
            to="/cart"
            className="relative p-2 rounded-full bg-primary/10 text-slate-900 hover:bg-primary/20 transition-colors"
          >
            <ShoppingBag className="size-5 text-primary" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="relative" ref={menuRef}>
            {isAuthenticated ? (
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center justify-center"
              >
                <User className="size-5" />
              </button>
            ) : (
              <Link 
                to="/login"
                className="p-2 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors flex items-center justify-center"
              >
                <User className="size-5" />
              </Link>
            )}

            {isMenuOpen && isAuthenticated && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                <div className="px-4 py-3 border-b border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Signed in as</p>
                  <p className="text-sm font-black text-slate-900 truncate">{user?.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                </div>
                
                <div className="py-1">
                  <button 
                    onClick={handleLogout}
                    className="w-full px-4 py-2 flex items-center gap-3 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </div>
              </div>
            )}
          </div>

          <button className="lg:hidden p-2 text-slate-600">
            <Menu className="size-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
