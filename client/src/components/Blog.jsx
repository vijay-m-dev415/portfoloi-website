import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, ArrowLeft, Search, Tag, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  const fallbackBlogs = [
    {
      _id: 'fallback_blog_1',
      title: 'The Future of CNG Systems and Field Safety Automation',
      summary: 'Explore how IoT devices and real-time telemetry are transforming high-pressure CNG stations by adding early automated shutdown systems.',
      content: `### Introduction to Modern Gas Stations

High-pressure Compressed Natural Gas (CNG) installations require strict adherence to safety standards. Historically, safety checks have been manual. However, the integration of IoT (Internet of Things) devices and real-time pressure transducers is changing the landscape entirely.

### Core Automated Safeguards
1. **Pneumatic ESD (Emergency Shut Down) Valves**: Controlled automatically by electric solenoids that sense drop in network pressures.
2. **Wi-Fi Telemetry Controllers**: Continuously stream ambient gas concentrations to localized monitoring dashboards.
3. **Multi-stage Relief Valves**: Safely dissipate over-pressure before pipe rupture thresholds are reached.

### Field Implementation Experiences
During my supervision work at **PS Green Energy**, we saw firsthand how automated alarms reduce response times from minutes to milliseconds, preventing catastrophic gas discharges and safeguarding field staff.`,
      tags: ['CNG', 'IoT', 'Safety', 'Engineering'],
      readTime: '4 min read',
      coverImage: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80',
      createdAt: '2026-05-15T00:00:00.000Z',
    },
    {
      _id: 'fallback_blog_2',
      title: 'Field Safety Protocols: Connecting Domestic PNG Lines Responsibly',
      summary: 'A field guide on residential Piped Natural Gas installations, emphasizing leak testing and technical regulator balancing.',
      content: `### Crafting Safe Residential PNG Systems

Piped Natural Gas (PNG) installations in domestic settings bring gas straight to home kitchens. While extremely convenient compared to cylinders, residential pipe routes require meticulous leak checks and balancing.

### Crucial Steps in PNG Commissioning

* **Visual Joint Assessment**: Ensuring threaded joints are wrapped properly with PTFE tape or high-temperature anaerobic sealant.
* **Soap-Bubble Testing**: Pressurizing lines and brushing joint unions with foaming soap mixtures to spot structural micro-leaks.
* **U-Tube Manometer Calibration**: Verifying that secondary gas regulators deliver precisely **21 millibars (mbar)** of working pressure directly to standard burner cooktops.

### Maintaining Customer Safety Habits
Field technicians must explain emergency actions to households (such as identifying the main yellow shut-off handle and the importance of venting the room rather than turning on light switches during a leak).`,
      tags: ['PNG', 'Field Operations', 'SOP', 'Safety'],
      readTime: '3 min read',
      coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      createdAt: '2026-05-20T00:00:00.000Z',
    },
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_URL}/blogs`);
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setBlogs(data.data);
        } else {
          setBlogs(fallbackBlogs);
        }
      } catch (err) {
        console.warn('Backend offline, loading offline blog database.');
        setBlogs(fallbackBlogs);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Format dynamic dates
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Extract all unique tags
  const allTags = ['All', ...new Set(blogs.flatMap(blog => blog.tags || []))];

  // Filter blogs
  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          blog.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'All' || blog.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {selectedBlog ? (
          /* READ SINGLE BLOG POST VIEW */
          <motion.article
            key="single-post"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            {/* Back Button */}
            <button
              onClick={() => setSelectedBlog(null)}
              className="flex items-center space-x-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors font-bold mb-8 group"
            >
              <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform" />
              <span>Back to Articles</span>
            </button>

            {/* Cover Image */}
            <div className="h-64 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-darkBg-border mb-8 shadow-glass-light dark:shadow-glass-dark">
              <img
                src={selectedBlog.coverImage}
                alt={selectedBlog.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4 font-semibold">
              <span className="flex items-center">
                <Calendar size={14} className="text-primary mr-1.5" />
                {formatDate(selectedBlog.createdAt)}
              </span>
              <span className="flex items-center">
                <Clock size={14} className="text-primary mr-1.5" />
                {selectedBlog.readTime}
              </span>
              <span className="flex items-center">
                <User size={14} className="text-primary mr-1.5" />
                Vijay Malviya
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 text-slate-800 dark:text-white leading-tight">
              {selectedBlog.title}
            </h1>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedBlog.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-semibold px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Article Markdown body styling content */}
            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-6 leading-relaxed text-sm sm:text-base border-t border-slate-200 dark:border-slate-800/50 pt-8">
              {selectedBlog.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white pt-4">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('* **') || paragraph.startsWith('1. **')) {
                  const listItems = paragraph.split('\n');
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2">
                      {listItems.map((item, itemIdx) => {
                        const cleanItem = item.replace(/^\*\s+\*\*|^\d+\.\s+\*\*/, '').split('**: ');
                        return (
                          <li key={itemIdx}>
                            <strong>{cleanItem[0]}</strong>: {cleanItem[1] || ''}
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
            </div>
          </motion.article>
        ) : (
          /* BLOG LIST VIEW */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Field Operations & Technical <span className="text-primary text-glow">Blogs</span>
              </h1>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm sm:text-base">
                Reflections, installation logs, and standard operating safety procedures compiled from years of gas industry fieldwork.
              </p>
              <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            </div>

            {/* Search & Tag Filter controls bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto">
              {/* Search bar */}
              <div className="relative w-full md:max-w-sm">
                <Search size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-primary transition-colors text-sm"
                />
              </div>

              {/* Tag filters list */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto items-center justify-center">
                <Tag size={16} className="text-slate-400 hidden sm:inline" />
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all duration-200 border ${
                      selectedTag === tag
                        ? 'bg-primary text-slate-900 border-primary shadow-glow'
                        : 'border-slate-300 dark:border-slate-800 hover:border-primary/50 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading Indicator */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="relative w-12 h-12">
                  <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin"></div>
                </div>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-20 bg-slate-100 dark:bg-darkBg-card rounded-2xl border border-slate-200 dark:border-darkBg-border max-w-md mx-auto p-8">
                <BookOpen className="mx-auto text-slate-400 mb-4" size={40} />
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-1">No articles found</h3>
                <p className="text-slate-500 text-sm">Try tweaking your search keywords or tags.</p>
              </div>
            ) : (
              /* Blog grid layout list */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {filteredBlogs.map((blog) => (
                  <motion.div
                    key={blog._id}
                    layout
                    whileHover={{ y: -4 }}
                    className="overflow-hidden rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg-card flex flex-col h-full shadow-glass-light dark:shadow-glass-dark group"
                  >
                    {/* Cover image */}
                    <div className="h-48 relative overflow-hidden bg-slate-800">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                        {blog.tags.slice(0, 2).map((t, idx) => (
                          <span key={idx} className="bg-slate-900/90 text-primary text-[10px] font-extrabold px-2 py-0.5 rounded border border-primary/20">
                            {t.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 font-semibold mb-3">
                        <span className="flex items-center">
                          <Calendar size={12} className="text-primary mr-1" />
                          {formatDate(blog.createdAt)}
                        </span>
                        <span className="flex items-center">
                          <Clock size={12} className="text-primary mr-1" />
                          {blog.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer" onClick={() => setSelectedBlog(blog)}>
                        {blog.title}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                        {blog.summary}
                      </p>

                      {/* Read button */}
                      <button
                        onClick={() => setSelectedBlog(blog)}
                        className="text-xs font-bold text-primary flex items-center space-x-1 mt-auto hover:text-primary-light"
                      >
                        <span>Read Full Article</span>
                        <span>&rarr;</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blog;
