import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Lock, User, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await login(username, password);
      if (res.success) {
        navigate('/admin');
      } else {
        setError(res.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('An unexpected login error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-100 dark:bg-gradient-to-br dark:from-[#0b132b] dark:via-[#1c2541] dark:to-black text-slate-800 dark:text-white">
      {/* Background Decorative blobs */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg-card shadow-glass-light dark:shadow-glass-dark relative z-10"
      >
        {/* Back link */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 hover:text-primary transition-colors mb-6 group focus:outline-none"
        >
          <ArrowLeft size={14} className="transform group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Portfolio</span>
        </button>

        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-4 shadow-glow">
            <Lock size={20} />
          </div>
          <h2 className="text-2xl font-black tracking-tight">Admin Portal</h2>
          <p className="text-slate-400 text-xs mt-1 font-semibold uppercase tracking-wider">Vijay Malviya CMS Login</p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center space-x-2 text-xs font-semibold mb-6 animate-shake">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Username</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-slate-900 dark:bg-primary text-white dark:text-slate-900 font-extrabold text-sm transition-all duration-300 hover:shadow-glow transform hover:-translate-y-0.5 hover:bg-slate-800 border-none cursor-pointer mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-slate-400 border-t-white dark:border-slate-900 dark:border-t-primary rounded-full animate-spin"></div>
            ) : (
              <span>Authorize Access</span>
            )}
          </button>
        </form>

        {/* Footnote details */}
        <div className="text-center mt-8 text-[10px] text-slate-500 dark:text-slate-400/70 border-t border-slate-200 dark:border-slate-800/50 pt-4 flex items-center justify-center space-x-1.5 font-semibold">
          <ShieldCheck size={12} className="text-primary" />
          <span>Demo Credentials: admin / adminpassword123</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
