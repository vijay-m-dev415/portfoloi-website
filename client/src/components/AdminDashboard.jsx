import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart3, Briefcase, BookOpen, Mail, Plus, Trash2, Edit2, ShieldAlert, CheckCircle, RefreshCw, Smartphone, Laptop, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const { token, logout, isDemoMode } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');

  // Analytics State
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);

  // Projects CRUD State
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', techStack: '', githubLink: '', liveLink: '', imageUrl: ''
  });

  // Blogs CRUD State
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: '', summary: '', content: '', tags: '', readTime: '', coverImage: ''
  });

  // Messages State
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(true);

  // Status Alerts
  const [status, setStatus] = useState(null); // { type: 'success'|'error', text: '' }

  // -------------------------------------------------------------
  // SEED & FALLBACK DUMMY DATA FOR DEMO MODE
  // -------------------------------------------------------------
  const dummyAnalytics = {
    totalPageviews: 284,
    totalUniqueVisitors: 98,
    pageHits: [
      { _id: '/', count: 184 },
      { _id: '/blog', count: 68 },
      { _id: '/admin', count: 32 }
    ],
    devices: [
      { _id: 'Desktop', count: 172 },
      { _id: 'Mobile', count: 96 },
      { _id: 'Tablet', count: 16 }
    ],
    browsers: [
      { _id: 'Chrome', count: 168 },
      { _id: 'Firefox', count: 54 },
      { _id: 'Safari', count: 42 },
      { _id: 'Edge', count: 20 }
    ],
    timeline: [
      { _id: '2026-05-24', views: 24, visitors: 10 },
      { _id: '2026-05-25', views: 32, visitors: 14 },
      { _id: '2026-05-26', views: 40, visitors: 18 },
      { _id: '2026-05-27', views: 36, visitors: 12 },
      { _id: '2026-05-28', views: 48, visitors: 20 },
      { _id: '2026-05-29', views: 54, visitors: 22 },
      { _id: '2026-05-30', views: 50, visitors: 18 }
    ]
  };

  const dummyMessages = [
    {
      _id: 'msg_1',
      name: 'Ramesh Patel',
      email: 'ramesh.patel@pipelinecorp.in',
      message: 'Hello Vijay, I saw your IoT Leakage Detector project. We have a supervisor opening at our pipeline terminal in Vadodara. Are you interested in relocating?',
      createdAt: '2026-05-28T10:30:00.000Z'
    },
    {
      _id: 'msg_2',
      name: 'Sarah Jenkins',
      email: 'sjenkins@energyconsultants.com',
      message: 'Hi Vijay! We are looking for an experienced operator with supervisor potential to manage a CNG station. Could you share your complete safety compliance list?',
      createdAt: '2026-05-29T14:45:00.000Z'
    }
  ];

  // -------------------------------------------------------------
  // FETCH METHODS
  // -------------------------------------------------------------
  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const res = await fetch(`${API_URL}/analytics/summary`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setAnalytics(data.data);
      } else {
        setAnalytics(dummyAnalytics);
      }
    } catch (err) {
      setAnalytics(dummyAnalytics);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const loadProjects = async () => {
    setProjectsLoading(true);
    try {
      const res = await fetch(`${API_URL}/projects`);
      const data = await res.json();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (err) {
      console.warn('Projects offline.');
    } finally {
      setProjectsLoading(false);
    }
  };

  const loadBlogs = async () => {
    setBlogsLoading(true);
    try {
      const res = await fetch(`${API_URL}/blogs`);
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
      }
    } catch (err) {
      console.warn('Blogs offline.');
    } finally {
      setBlogsLoading(false);
    }
  };

  const loadMessages = async () => {
    setMessagesLoading(true);
    try {
      const res = await fetch(`${API_URL}/contacts`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setMessages(data.data);
      } else {
        const localMessages = JSON.parse(localStorage.getItem('demoMessages')) || [];
        setMessages([...localMessages, ...dummyMessages]);
      }
    } catch (err) {
      const localMessages = JSON.parse(localStorage.getItem('demoMessages')) || [];
      setMessages([...localMessages, ...dummyMessages]);
    } finally {
      setMessagesLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadAnalytics();
      loadProjects();
      loadBlogs();
      loadMessages();
    }
  }, [token]);

  const showStatus = (type, text) => {
    setStatus({ type, text });
    setTimeout(() => setStatus(null), 4000);
  };

  // -------------------------------------------------------------
  // PROJECTS CRUD OPERATIONS
  // -------------------------------------------------------------
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const url = editingProject ? `${API_URL}/projects/${editingProject._id}` : `${API_URL}/projects`;
    const method = editingProject ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(projectForm)
      });
      const data = await res.json();

      if (data.success) {
        showStatus('success', editingProject ? 'Project updated!' : 'Project created!');
        setProjectForm({ title: '', description: '', techStack: '', githubLink: '', liveLink: '', imageUrl: '' });
        setEditingProject(null);
        loadProjects();
      } else {
        showStatus('error', data.message || 'Action failed');
      }
    } catch (err) {
      // Simulate local CRUD in demo/offline mode
      if (isDemoMode || err) {
        const simulated = {
          _id: editingProject ? editingProject._id : `sim_proj_${Date.now()}`,
          ...projectForm,
          techStack: projectForm.techStack.split(',').map(s => s.trim())
        };
        if (editingProject) {
          setProjects(prev => prev.map(p => p._id === editingProject._id ? simulated : p));
        } else {
          setProjects(prev => [simulated, ...prev]);
        }
        setProjectForm({ title: '', description: '', techStack: '', githubLink: '', liveLink: '', imageUrl: '' });
        setEditingProject(null);
        showStatus('success', 'Simulated change in Demo/Offline mode!');
      }
    }
  };

  const handleEditProject = (proj) => {
    setEditingProject(proj);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      techStack: Array.isArray(proj.techStack) ? proj.techStack.join(', ') : proj.techStack,
      githubLink: proj.githubLink || '',
      liveLink: proj.liveLink || '',
      imageUrl: proj.imageUrl || ''
    });
    setActiveTab('projects-form');
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      const res = await fetch(`${API_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        showStatus('success', 'Project deleted');
        loadProjects();
      }
    } catch (err) {
      if (isDemoMode) {
        setProjects(prev => prev.filter(p => p._id !== id));
        showStatus('success', 'Simulated project deletion (Demo)');
      }
    }
  };

  // -------------------------------------------------------------
  // BLOGS CRUD OPERATIONS
  // -------------------------------------------------------------
  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    const url = editingBlog ? `${API_URL}/blogs/${editingBlog._id}` : `${API_URL}/blogs`;
    const method = editingBlog ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(blogForm)
      });
      const data = await res.json();

      if (data.success) {
        showStatus('success', editingBlog ? 'Article updated!' : 'Article posted!');
        setBlogForm({ title: '', summary: '', content: '', tags: '', readTime: '', coverImage: '' });
        setEditingBlog(null);
        loadBlogs();
      } else {
        showStatus('error', data.message || 'Action failed');
      }
    } catch (err) {
      if (isDemoMode || err) {
        const simulated = {
          _id: editingBlog ? editingBlog._id : `sim_blog_${Date.now()}`,
          ...blogForm,
          tags: blogForm.tags.split(',').map(s => s.trim()),
          createdAt: editingBlog ? editingBlog.createdAt : new Date().toISOString()
        };
        if (editingBlog) {
          setBlogs(prev => prev.map(b => b._id === editingBlog._id ? simulated : b));
        } else {
          setBlogs(prev => [simulated, ...prev]);
        }
        setBlogForm({ title: '', summary: '', content: '', tags: '', readTime: '', coverImage: '' });
        setEditingBlog(null);
        showStatus('success', 'Simulated change in Demo/Offline mode!');
      }
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      summary: blog.summary,
      content: blog.content,
      tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags,
      readTime: blog.readTime || '',
      coverImage: blog.coverImage || ''
    });
    setActiveTab('blogs-form');
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      const res = await fetch(`${API_URL}/blogs/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        showStatus('success', 'Blog deleted');
        loadBlogs();
      }
    } catch (err) {
      if (isDemoMode) {
        setBlogs(prev => prev.filter(b => b._id !== id));
        showStatus('success', 'Simulated blog deletion (Demo)');
      }
    }
  };

  // -------------------------------------------------------------
  // MESSAGE REMOVAL
  // -------------------------------------------------------------
  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      const res = await fetch(`${API_URL}/contacts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        showStatus('success', 'Message cleared');
        loadMessages();
      }
    } catch (err) {
      if (isDemoMode || err) {
        // Remove from local storage
        const localMessages = JSON.parse(localStorage.getItem('demoMessages')) || [];
        const filtered = localMessages.filter(m => m._id !== id);
        localStorage.setItem('demoMessages', JSON.stringify(filtered));

        setMessages(prev => prev.filter(m => m._id !== id));
        showStatus('success', 'Simulated message deletion (Demo)');
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 bg-transparent text-slate-800 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/60 pb-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Admin <span className="text-primary text-glow">Dashboard</span>
            </h1>
            {isDemoMode && (
              <span className="inline-block mt-1 text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-500 font-bold uppercase tracking-wider animate-pulse">
                Offline Demo Mode Active
              </span>
            )}
          </div>
          <button
            onClick={logout}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition-colors text-sm font-bold border-none cursor-pointer"
          >
            Logout session
          </button>
        </div>

        {/* Status Toast Notification banner */}
        {status && (
          <div className={`p-4 rounded-xl text-xs sm:text-sm font-bold mb-6 flex items-center space-x-2 animate-bounce ${
            status.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}>
            {status.type === 'success' ? <CheckCircle size={16} /> : <ShieldAlert size={16} />}
            <span>{status.text}</span>
          </div>
        )}

        {/* Outer Grid Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Side Navbar tabs panel */}
          <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2 p-4 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/60 backdrop-blur-glass shadow-glass-light dark:shadow-glass-dark">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex-grow sm:flex-grow-0 flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border-none transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${
                activeTab === 'analytics' 
                  ? 'bg-gradient-to-r from-primary to-blue-500 text-slate-900 shadow-glow font-extrabold' 
                  : 'hover:bg-primary/10 text-slate-400 hover:text-primary'
              }`}
            >
              <BarChart3 size={16} />
              <span>Visitor Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-grow sm:flex-grow-0 flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border-none transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${
                activeTab.includes('projects') 
                  ? 'bg-gradient-to-r from-primary to-blue-500 text-slate-900 shadow-glow font-extrabold' 
                  : 'hover:bg-primary/10 text-slate-400 hover:text-primary'
              }`}
            >
              <Briefcase size={16} />
              <span>Manage Projects</span>
            </button>

            <button
              onClick={() => setActiveTab('blogs')}
              className={`flex-grow sm:flex-grow-0 flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border-none transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${
                activeTab.includes('blogs') 
                  ? 'bg-gradient-to-r from-primary to-blue-500 text-slate-900 shadow-glow font-extrabold' 
                  : 'hover:bg-primary/10 text-slate-400 hover:text-primary'
              }`}
            >
              <BookOpen size={16} />
              <span>Manage Blogs</span>
            </button>

            <button
              onClick={() => setActiveTab('messages')}
              className={`flex-grow sm:flex-grow-0 flex items-center space-x-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border-none transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${
                activeTab === 'messages' 
                  ? 'bg-gradient-to-r from-primary to-blue-500 text-slate-900 shadow-glow font-extrabold' 
                  : 'hover:bg-primary/10 text-slate-400 hover:text-primary'
              }`}
            >
              <Mail size={16} />
              <div className="flex items-center justify-between w-full">
                <span>Inbox Messages</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  activeTab === 'messages' ? 'bg-slate-900 text-primary' : 'bg-primary/20 text-primary'
                }`}>{messages.length}</span>
              </div>
            </button>
          </div>

          {/* Main Content Window panel */}
          <div className="lg:col-span-9">
            
            {/* 1. VISITOR ANALYTICS TAB PANEL */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {analyticsLoading ? (
                  <div className="flex items-center justify-center p-12"><RefreshCw className="animate-spin text-primary" /></div>
                ) : (
                  <>
                    {/* Top Stat widgets row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {/* Metric 1: Pageviews */}
                      <div className="p-5 rounded-2xl border-t-2 border-t-primary border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass flex items-center justify-between shadow-glass-light dark:shadow-glass-dark">
                        <div>
                          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pageviews</span>
                          <span className="block text-2xl font-black text-slate-800 dark:text-white mt-1 text-glow">{analytics?.totalPageviews}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-glow">
                          <Globe size={18} />
                        </div>
                      </div>

                      {/* Metric 2: Unique Hits */}
                      <div className="p-5 rounded-2xl border-t-2 border-t-blue-400 border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass flex items-center justify-between shadow-glass-light dark:shadow-glass-dark">
                        <div>
                          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Unique Hits</span>
                          <span className="block text-2xl font-black text-blue-400 mt-1">{analytics?.totalUniqueVisitors}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          <BarChart3 size={18} />
                        </div>
                      </div>

                      {/* Metric 3: PC Hits */}
                      <div className="p-5 rounded-2xl border-t-2 border-t-purple-400 border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass flex items-center justify-between shadow-glass-light dark:shadow-glass-dark">
                        <div>
                          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Device: PC</span>
                          <span className="block text-2xl font-black text-purple-400 mt-1">{analytics?.devices.find(d => d._id === 'Desktop')?.count || 0}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          <Laptop size={18} />
                        </div>
                      </div>

                      {/* Metric 4: Mobile Hits */}
                      <div className="p-5 rounded-2xl border-t-2 border-t-amber-400 border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass flex items-center justify-between shadow-glass-light dark:shadow-glass-dark">
                        <div>
                          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Device: Mobile</span>
                          <span className="block text-2xl font-black text-amber-400 mt-1">{analytics?.devices.find(d => d._id === 'Mobile')?.count || 0}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          <Smartphone size={18} />
                        </div>
                      </div>
                    </div>

                    {/* Timeline Charts & Path Lists */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Timeline bar chart simulated column */}
                      <div className="p-6 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass shadow-glass-light dark:shadow-glass-dark">
                        <h3 className="text-sm font-bold text-slate-400 mb-6 flex items-center uppercase tracking-wider"><BarChart3 size={16} className="mr-2 text-primary text-glow" /> Traffic Hits (Last 7 Days)</h3>
                        <div className="h-48 flex items-end justify-between space-x-2 pt-4 relative">
                          {/* Background Grid Lines */}
                          <div className="absolute inset-x-0 top-6 border-t border-slate-300 dark:border-slate-800/60 pointer-events-none"></div>
                          <div className="absolute inset-x-0 top-18 border-t border-slate-300 dark:border-slate-800/60 pointer-events-none"></div>
                          <div className="absolute inset-x-0 top-30 border-t border-slate-300 dark:border-slate-800/60 pointer-events-none"></div>
                          
                          {analytics?.timeline.map((day, idx) => (
                            <div key={idx} className="flex flex-col items-center flex-grow group z-10">
                              <span className="text-[9px] text-primary opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-bold text-glow">{day.views}</span>
                              <div
                                style={{ height: `${Math.max((day.views / (Math.max(...analytics.timeline.map(t => t.views)) || 10)) * 100, 10)}%` }}
                                className="w-full bg-gradient-to-t from-primary/10 to-primary/40 hover:from-primary hover:to-blue-400 rounded-t-lg transition-all duration-300 transform group-hover:scale-y-105 cursor-pointer shadow-glow-sm hover:shadow-glow"
                              ></div>
                              <span className="text-[9px] text-slate-400 mt-2.5 font-bold">{day._id.split('-')[2]}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top Pages table */}
                      <div className="p-6 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass shadow-glass-light dark:shadow-glass-dark">
                        <h3 className="text-sm font-bold text-slate-400 mb-6 flex items-center uppercase tracking-wider"><Globe size={16} className="mr-2 text-primary text-glow" /> Top Visited Paths</h3>
                        <div className="space-y-4">
                          {analytics?.pageHits.map((hit, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm border-b border-slate-200 dark:border-slate-800/40 pb-2.5">
                              <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono text-xs">{hit._id}</span>
                              <span className="bg-primary/10 border border-primary/20 text-primary font-black px-2.5 py-1 rounded-md text-[10px] uppercase tracking-wider shadow-glow-sm">{hit.count} views</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* 2. PROJECTS MANAGEMENT PANEL */}
            {activeTab === 'projects' && (
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass shadow-glass-light dark:shadow-glass-dark">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Active Portfolio Projects</h3>
                  <button
                    onClick={() => {
                      setEditingProject(null);
                      setProjectForm({ title: '', description: '', techStack: '', githubLink: '', liveLink: '', imageUrl: '' });
                      setActiveTab('projects-form');
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-primary text-slate-900 text-xs font-black border-none cursor-pointer hover:shadow-glow transition-all duration-300 transform active:scale-95"
                  >
                    <Plus size={14} />
                    <span>Create Project</span>
                  </button>
                </div>

                {projectsLoading ? (
                  <div className="flex justify-center p-8"><RefreshCw className="animate-spin text-primary" /></div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-xs">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Tech Tags</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((proj) => (
                          <tr key={proj._id} className="border-b border-slate-200 dark:border-slate-800/40 text-slate-600 dark:text-slate-300 hover:bg-slate-200/30 dark:hover:bg-slate-800/20 transition-colors duration-250">
                            <td className="py-4 font-bold text-slate-800 dark:text-white">{proj.title}</td>
                            <td className="py-4">
                              <div className="flex flex-wrap gap-1">
                                {proj.techStack.slice(0, 3).map((tag, idx) => (
                                  <span key={idx} className="bg-slate-200 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/50 text-[9px] font-bold text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md">{tag}</span>
                                ))}
                              </div>
                            </td>
                            <td className="py-4 text-right flex items-center justify-end space-x-2">
                              <button onClick={() => handleEditProject(proj)} className="p-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-primary border-none cursor-pointer transition-colors"><Edit2 size={12} /></button>
                              <button onClick={() => handleDeleteProject(proj._id)} className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border-none cursor-pointer transition-colors"><Trash2 size={12} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* PROJECTS FORM TAB */}
            {activeTab === 'projects-form' && (
              <form onSubmit={handleProjectSubmit} className="bg-slate-50 dark:bg-darkBg-card border border-slate-200 dark:border-darkBg-border p-6 rounded-2xl shadow-glass-light dark:shadow-glass-dark space-y-4">
                <h3 className="text-lg font-bold mb-4">{editingProject ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Project Title</label>
                    <input type="text" required value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Tech Stack (comma separated)</label>
                    <input type="text" required value={projectForm.techStack} onChange={e => setProjectForm({...projectForm, techStack: e.target.value})} placeholder="IoT, Arduino C++, ESP8266" className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Description</label>
                  <textarea required rows={4} value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary"></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">GitHub Code Link</label>
                    <input type="text" value={projectForm.githubLink} onChange={e => setProjectForm({...projectForm, githubLink: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Live Demo URL</label>
                    <input type="text" value={projectForm.liveLink} onChange={e => setProjectForm({...projectForm, liveLink: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Cover Image Path/URL</label>
                    <input type="text" value={projectForm.imageUrl} onChange={e => setProjectForm({...projectForm, imageUrl: e.target.value})} placeholder="https://images.unsplash.com/..." className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-primary text-slate-900 font-extrabold text-xs border-none cursor-pointer">Save Project</button>
                  <button type="button" onClick={() => setActiveTab('projects')} className="px-6 py-2.5 rounded-xl bg-slate-700 text-white font-semibold text-xs border-none cursor-pointer">Cancel</button>
                </div>
              </form>
            )}

            {/* 3. BLOGS MANAGEMENT PANEL */}
            {activeTab === 'blogs' && (
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50/50 dark:bg-darkBg-card/40 backdrop-blur-glass shadow-glass-light dark:shadow-glass-dark">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Active Blog Articles</h3>
                  <button
                    onClick={() => {
                      setEditingBlog(null);
                      setBlogForm({ title: '', summary: '', content: '', tags: '', readTime: '', coverImage: '' });
                      setActiveTab('blogs-form');
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-primary text-slate-900 text-xs font-black border-none cursor-pointer hover:shadow-glow transition-all duration-300 transform active:scale-95"
                  >
                    <Plus size={14} />
                    <span>Post Article</span>
                  </button>
                </div>

                {blogsLoading ? (
                  <div className="flex justify-center p-8"><RefreshCw className="animate-spin text-primary" /></div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-xs">
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Read Time</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogs.map((b) => (
                          <tr key={b._id} className="border-b border-slate-200 dark:border-slate-800/40 text-slate-600 dark:text-slate-300 hover:bg-slate-200/30 dark:hover:bg-slate-800/20 transition-colors duration-250">
                            <td className="py-4 font-bold text-slate-800 dark:text-white line-clamp-1">{b.title}</td>
                            <td className="py-4 font-semibold text-xs text-primary">{b.readTime}</td>
                            <td className="py-4 text-right flex items-center justify-end space-x-2">
                              <button onClick={() => handleEditBlog(b)} className="p-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-primary border-none cursor-pointer transition-colors"><Edit2 size={12} /></button>
                              <button onClick={() => handleDeleteBlog(b._id)} className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border-none cursor-pointer transition-colors"><Trash2 size={12} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* BLOGS FORM TAB */}
            {activeTab === 'blogs-form' && (
              <form onSubmit={handleBlogSubmit} className="bg-slate-50 dark:bg-darkBg-card border border-slate-200 dark:border-darkBg-border p-6 rounded-2xl shadow-glass-light dark:shadow-glass-dark space-y-4">
                <h3 className="text-lg font-bold mb-4">{editingBlog ? 'Edit Blog Article' : 'Write New Blog Article'}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Blog Title</label>
                    <input type="text" required value={blogForm.title} onChange={e => setBlogForm({...blogForm, title: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Read Time (min)</label>
                    <input type="text" value={blogForm.readTime} onChange={e => setBlogForm({...blogForm, readTime: e.target.value})} placeholder="5 min read" className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Tags (comma separated)</label>
                    <input type="text" value={blogForm.tags} onChange={e => setBlogForm({...blogForm, tags: e.target.value})} placeholder="Safety, PNG, Engineering" className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Cover Image Path</label>
                    <input type="text" value={blogForm.coverImage} onChange={e => setBlogForm({...blogForm, coverImage: e.target.value})} placeholder="https://images.unsplash.com/..." className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Short Summary (preview card text)</label>
                  <textarea required rows={2} maxLength={300} value={blogForm.summary} onChange={e => setBlogForm({...blogForm, summary: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary"></textarea>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Markdown Content</label>
                  <textarea required rows={8} value={blogForm.content} onChange={e => setBlogForm({...blogForm, content: e.target.value})} className="w-full p-2.5 border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-none focus:border-primary font-mono"></textarea>
                </div>

                <div className="flex gap-2 pt-4">
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-primary text-slate-900 font-extrabold text-xs border-none cursor-pointer">Save Article</button>
                  <button type="button" onClick={() => setActiveTab('blogs')} className="px-6 py-2.5 rounded-xl bg-slate-700 text-white font-semibold text-xs border-none cursor-pointer">Cancel</button>
                </div>
              </form>
            )}

            {/* 4. MESSAGES TAB PANEL */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                {messagesLoading ? (
                  <div className="flex justify-center p-8"><RefreshCw className="animate-spin text-primary" /></div>
                ) : messages.length === 0 ? (
                  <div className="text-center p-12 bg-slate-50 dark:bg-darkBg-card rounded-2xl border border-slate-200 dark:border-darkBg-border">
                    <Mail className="mx-auto text-slate-400 mb-2" size={32} />
                    <p className="text-slate-500 text-sm">Your message box is empty.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {messages.map((msg) => (
                      <div key={msg._id} className="p-6 rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg-card shadow-glass-light dark:shadow-glass-dark relative group">
                        <button
                          onClick={() => handleDeleteMessage(msg._id)}
                          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 border-none cursor-pointer transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="flex items-center space-x-2 mb-3">
                          <span className="font-extrabold text-slate-800 dark:text-white">{msg.name}</span>
                          <span className="text-slate-400 text-xs font-semibold">|</span>
                          <a href={`mailto:${msg.email}`} className="text-xs text-primary font-bold hover:underline">{msg.email}</a>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed pr-8">{msg.message}</p>
                        <span className="block text-[10px] text-slate-400 mt-4 font-semibold">{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
