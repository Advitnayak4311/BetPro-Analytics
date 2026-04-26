import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit clicked", { email, password });
    // Simulate login
    login({ 
      id: '1', 
      name: email.split('@')[0] || 'User', 
      email 
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-600/20 blur-[120px] rounded-full"></div>

      <div 
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary-500/40 mx-auto mb-4">
            <TrendingUp className="text-white w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">BetPro Analytics</h1>
          <p className="text-slate-400 mt-2">The ultimate tracking suite for pro bettors.</p>
        </div>

        <div className="glass p-8 rounded-3xl border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field bg-white/5 border-white/10 text-white placeholder:text-slate-600"
                placeholder="name@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field bg-white/5 border-white/10 text-white placeholder:text-slate-600"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit"
              className="btn-primary w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-lg font-bold group"
            >
              Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-success" />
              Secure AES Encryption
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Zap className="w-4 h-4 text-warning" />
              Real-time Analytics
            </div>
          </div>
        </div>
        
        <p className="text-center text-slate-500 mt-8 text-sm">
          Don't have an account? <span className="text-primary-400 font-bold cursor-pointer hover:underline">Request Access</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
