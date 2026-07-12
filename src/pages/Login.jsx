import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Truck, ShieldAlert } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Toast from '../components/Toast';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@transitops.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate login loading
    setTimeout(() => {
      setLoading(false);
      setToast({ show: true, message: 'Login successful! Welcoming to TransitOps.', type: 'success' });
      
      // Navigate to dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 800);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans">
      {/* Toast Notification */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      {/* Left Screen: Gradient & Illustration */}
      <div className="lg:w-1/2 bg-slate-900 flex flex-col justify-between p-8 md:p-12 text-white relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-650/10 blur-3xl -mr-60 -mt-20" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-3xl -ml-40 -mb-20" />

        {/* Top Header */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="h-10 w-10 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Truck size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight select-none">
            Transit<span className="text-brand-blue">Ops</span>
          </span>
        </div>

        {/* Center Tagline */}
        <div className="my-auto max-w-lg relative z-10 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight"
          >
            Intelligent Fleet Management & Logistics Admin.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-slate-400 text-base md:text-lg font-medium leading-relaxed"
          >
            Real-time vehicle tracking, predictive service schedules, automated expenses dispatching, and optimized driver routing all in one single enterprise hub.
          </motion.p>

          {/* Quick Metrics display */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800"
          >
            <div>
              <p className="text-xl font-bold text-white">99.8%</p>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Uptime</p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">25 Active</p>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Vehicles</p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">100%</p>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Secure</p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-xs text-slate-500 relative z-10 flex justify-between items-center">
          <span>&copy; {new Date().getFullYear()} TransitOps Inc. All rights reserved.</span>
          <span className="flex items-center gap-1">
            <Lock size={12} /> Enterprise SSO
          </span>
        </div>
      </div>

      {/* Right Screen: Login Card */}
      <div className="lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-[#F8FAFC]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white p-8 rounded-2xl shadow-premium border border-slate-100/80"
        >
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1.5">Welcome Back</h1>
            <p className="text-sm font-medium text-slate-400">Sign in to manage your vehicle fleet</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="e.g. admin@transitops.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
            />

            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
            />

            {/* Checkbox Remember Me & Forgot Password link */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 font-medium select-none cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-blue focus:ring-blue-500 transition-colors"
                />
                Remember me
              </label>
              <a href="#" className="font-semibold text-brand-blue hover:text-blue-700 transition-colors">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3 mt-2 shadow-lg hover:shadow-blue-500/20"
              loading={loading}
            >
              Sign In
            </Button>
          </form>

          {/* Social Sign In placeholder */}
          <div className="mt-8 border-t border-slate-100 pt-6 text-center space-y-4">
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              TransitOps Secure Admin Access
            </p>
            <p className="text-xs text-slate-400">
              Need account assistance? <a href="#" className="font-semibold text-brand-blue hover:text-blue-700 transition-colors">Contact system admin</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
