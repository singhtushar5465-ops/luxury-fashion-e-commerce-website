import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: 'user-' + Date.now(),
      name: isLogin ? formData.email.split('@')[0] : formData.name,
      email: formData.email,
      addresses: [],
      orders: [],
    });
    navigate('/profile');
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-32 pb-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light tracking-wide mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-white/40">
            {isLogin ? 'Sign in to your AURA account' : 'Join the AURA community'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="john@example.com"
              className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
              required
            />
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 pr-12 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-xs text-white/40 hover:text-white transition-colors">
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-white text-black text-xs font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:bg-gold transition-colors"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-white/40">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-white hover:text-gold transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-xs text-center text-white/30 mb-4">Or continue with</p>
          <div className="flex gap-3">
            {['Google', 'Apple'].map(provider => (
              <button
                key={provider}
                className="flex-1 py-3 border border-white/10 text-sm hover:bg-white/5 transition-colors"
              >
                {provider}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
