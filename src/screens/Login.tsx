import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Sparkles, ArrowLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check credentials
    if (email === 'Sayakaharu1@gmail.com' && password === '123456') {
      setError('');
      login(email, 'Sayaka Haru');
      // Simulate login and redirect to home
      navigate('/');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <main className="flex-1 flex items-stretch min-h-[calc(100vh-80px)] relative">
      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 z-50 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:border-primary transition-all shadow-sm lg:hidden"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <Link 
        to="/" 
        className="absolute top-8 left-8 z-50 hidden lg:flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:border-primary transition-all shadow-sm"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>
      {/* Left Side - Image */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_DtlFhvrauu2DzE9W0diXNW4LD0w0KMDQMagN8zEX_-n11sAmzP0mw7odT4rmVOs9x7gf-yt_r1iIf1A0MTf0HJpi1kMgAPGZfigOdOFwldXVf0PlMtPlM8VUJ_ljK2c2eLdPwCCJJfECoGSjjFNv9zacmsOhyw8KhHh44ZVp0hhMELAGcWry6MLFhM9P25mvgMqc-jtOo7_7NqIb_EywcbeJGCO2dpKbaR5YD0XW-edABA4mrV__RmBISHJVJrF6osq8X9_tFHQ" 
          alt="Login Visual" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="size-8" />
            <h2 className="text-2xl font-black">Fandom Handmade</h2>
          </div>
          <p className="text-xl font-medium leading-relaxed">
            "The best place to find unique treasures from your favorite worlds."
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
            <p className="text-slate-500">Sign in to your account to continue your journey.</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form className="flex flex-col gap-6" onSubmit={handleSignIn}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            <button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-primary/25">
              Sign In
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-slate-400 font-bold tracking-widest">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-12 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all font-bold text-sm">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="size-5" alt="Google" />
              Google
            </button>
            <button className="h-12 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all font-bold text-sm">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="size-5" alt="Facebook" />
              Facebook
            </button>
          </div>

          <p className="text-center text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
