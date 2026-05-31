import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am Vijay's AI Assistant 👨‍🔧. Ask me anything about his skills in gas pipeline operations, supervisor roles, safety certifications, or IoT leakage detectors!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message to screen
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: userMessage },
    ]);

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, sender: 'bot', text: data.reply },
        ]);
      } else {
        throw new Error();
      }
    } catch (err) {
      // Direct offline frontend fallback in case backend server is unreachable
      setTimeout(() => {
        let reply = "I apologize, my telemetry connection is temporarily offline! However, you can read about Vijay's 4+ years of expertise in CNG/PNG installations on the About section, or write to him directly via the Contact form!";
        const msgLower = userMessage.toLowerCase();
        if (msgLower.includes('experience') || msgLower.includes('work')) {
          reply = "Vijay has over 2 years of experience as an Operations Supervisor at PS Green Energy, and operator expertise at Aavantika Gas, Shree Sai Engineering, and Sopan O&M.";
        } else if (msgLower.includes('skill') || msgLower.includes('expert')) {
          reply = "Vijay specializes in high-pressure CNG stations, domestic PNG jointing, soap-bubble leak verification, and U-tube manometer pressure calibrations (21 mbar).";
        } else if (msgLower.includes('project') || msgLower.includes('iot')) {
          reply = "Vijay built an IoT Gas Leakage Detector using ESP8266 and MQ-5 sensors, and an optical Flame-Isolation pipeline valve shutoff system.";
        }
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 2, sender: 'bot', text: reply },
        ]);
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-[320px] sm:w-[360px] h-[480px] rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg-card shadow-glass-light dark:shadow-glass-dark overflow-hidden flex flex-col mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900 border-b border-white/5 flex items-center justify-between text-white">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary shadow-glow border border-primary/20">
                  <Flame size={16} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold leading-none">Vijay's AI Guide</h4>
                  <span className="text-[10px] text-green-400 font-semibold flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1 animate-ping"></span>
                    Operational Online
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-2 ${
                    msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                      msg.sender === 'bot'
                        ? 'bg-primary/10 border border-primary/20 text-primary'
                        : 'bg-slate-700 text-white'
                    }`}
                  >
                    {msg.sender === 'bot' ? <Bot size={14} /> : <User size={14} />}
                  </div>
                  
                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm max-w-[80%] leading-relaxed ${
                      msg.sender === 'bot'
                        ? 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-300 dark:border-slate-700/30'
                        : 'bg-primary text-slate-900 font-medium rounded-tr-none shadow-glow'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <div className="flex items-start space-x-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xs">
                    <Bot size={14} />
                  </div>
                  <div className="bg-slate-200 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0s' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800/50 bg-white dark:bg-slate-900 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask about skills, work history..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full px-4 py-2 text-slate-800 dark:text-white text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2 rounded-full bg-slate-900 dark:bg-primary text-white dark:text-slate-900 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all border-none"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-slate-900 dark:bg-primary text-white dark:text-slate-900 flex items-center justify-center shadow-glass-dark dark:shadow-glow border-none cursor-pointer focus:outline-none relative group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }} className="flex items-center justify-center">
              <MessageSquare size={24} />
              {/* Notification Badge Dot */}
              <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-slate-900 dark:border-primary flex items-center justify-center text-[8px] font-black text-white">1</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default AIChatbot;
