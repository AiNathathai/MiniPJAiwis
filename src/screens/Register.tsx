import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration
    login(email, name);
    // Redirect to home
    navigate('/');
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
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyaBnGEhYikSW44mV_SX_GDtYEhiN6VS5RqG3imT-A3MG1k5seGhB0A2yePTwmexMbnRq2DAT4wzbpN4vHJZc-AACKT9mJTWAVZcH1353Yi4sIKtx7ii_q1I8ebANDU5Yd_5Q0yVMDV-fdZsVFDnJb6tJGultFV_hDNcWCix9Sgob4NvcXiTmaHf-YZ2KQDhqxCo6FItxaOfb2zvSQ6aVRxiZiJyShgzxm_WVKysLKS8QvvvnI-ixyiZ37obuljkgTX1nu5ZQdh58" 
          alt="Register Visual" 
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
            "Join our community of fans and creators today."
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create Account</h1>
            <p className="text-slate-500">Join the ultimate marketplace for fan-made treasures.</p>
          </div>

          <form className="flex flex-col gap-6" onSubmit={handleRegister}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-700">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-5" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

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
              <label className="text-sm font-bold text-slate-700">Password</label>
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

            <div className="flex items-center gap-2">
              <input type="checkbox" id="terms" required className="rounded border-slate-300 text-primary focus:ring-primary" />
              <label htmlFor="terms" className="text-xs text-slate-500">
                I agree to the <a href="#" className="text-primary font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary font-bold hover:underline">Privacy Policy</a>.
              </label>
            </div>

            <button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-primary/25">
              Create Account
              <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-center text-sm text-slate-500">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;
