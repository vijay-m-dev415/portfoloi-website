import React from 'react';
import { ArrowRight, FileDown, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Badge Intro */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs sm:text-sm font-semibold tracking-wide mb-6"
        >
          <Award size={16} className="animate-spin" style={{ animationDuration: '6s' }} />
          <span>Safety-First Certified Operations</span>
        </motion.div>

        {/* Name and Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Hello, I'm <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 text-glow">
            Vijay Malviya
          </span>
        </motion.h1>

        {/* Professional Subtitles */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-400 dark:text-slate-300 mb-8 max-w-3xl mx-auto px-2"
        >
          Gas Industry Professional <span className="text-primary">|</span> Field Operations Supervisor
        </motion.h2>

        {/* Summary Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed px-4"
        >
          Dedicated and safety-first executive with hands-on expertise in high-pressure CNG stations, domestic & industrial PNG pipeline connections, and technical safety automations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          <button
            onClick={() => handleScroll('contact')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-slate-900 font-bold transition-all duration-300 hover:shadow-glow transform hover:-translate-y-0.5 text-sm sm:text-base"
          >
            <span>Hire Me</span>
            <ArrowRight size={18} />
          </button>
          
          <button
            onClick={() => handleScroll('projects')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full border border-slate-300 dark:border-slate-700 bg-white/5 dark:bg-black/10 hover:bg-white/10 hover:border-primary/50 text-slate-800 dark:text-slate-200 font-semibold transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base"
          >
            <span>View Projects</span>
          </button>
        </motion.div>
      </div>

      {/* Industrial Safety Stripe Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-primary to-yellow-400 animate-pulse"></div>
    </section>
  );
};

export default Hero;
