import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center p-6 relative overflow-hidden font-sans">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-3xl -ml-20 -mb-20" />

      <div className="text-center space-y-6 max-w-md relative z-10">
        {/* Brand */}
        <div className="flex items-center justify-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Truck size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight select-none">
            Transit<span className="text-brand-blue">Ops</span>
          </span>
        </div>

        {/* 404 Visual */}
        <div className="relative inline-block">
          <h1 className="text-9xl font-black tracking-tight text-slate-800 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-slate-200 tracking-wide bg-slate-900 px-4 py-1.5 rounded-xl border border-slate-800">
              Page Lost
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-100">Looking for a route?</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            The page you are looking for has been moved, deleted, or does not exist. Please check the address or return to the fleet center.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <Button variant="secondary" onClick={() => navigate(-1)} icon={ArrowLeft} className="bg-slate-850 hover:bg-slate-800 text-slate-300">
            Back
          </Button>
          <Button variant="primary" onClick={() => navigate('/dashboard')} icon={Home}>
            Console Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
