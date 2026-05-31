import React from 'react';
import { ShieldCheck, Cpu } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-slate-200 dark:border-slate-800/50 bg-slate-100 dark:bg-[#080d1a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
        
        {/* Left Side: Brand copyright */}
        <div className="flex items-center space-x-2">
          <span className="font-extrabold tracking-wide text-slate-700 dark:text-slate-200">
            VIJAY<span className="text-primary text-glow font-black">.M</span>
          </span>
          <span>&copy; {currentYear} All Rights Reserved.</span>
        </div>

        {/* Center: Indicators */}
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <ShieldCheck size={14} className="text-primary" />
            <span>HSE Safe Operations</span>
          </span>
          <span className="flex items-center space-x-1">
            <Cpu size={14} className="text-primary" />
            <span>IoT Automated Telemetry</span>
          </span>
        </div>

        {/* Right Side: Design attribution */}
        <div>
          <span>Crafted with 💚 for Vijay Malviya</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
