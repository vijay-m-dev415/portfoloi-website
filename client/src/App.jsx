import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import AIChatbot from './components/AIChatbot';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Visitor Analytics Tracking Middleware
const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const registerHit = async () => {
      try {
        const activePath = location.pathname + location.hash;
        await fetch(`${API_URL}/analytics/hit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ path: activePath || '/' }),
        });
      } catch (err) {
        // Silent pass in case server is unreachable
      }
    };
    registerHit();
  }, [location]);

  return null;
};

// Main Single Page Portfolio Section assembler
const HomeView = () => {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
};

// Global Layout Shell Component to wrap routes
const LayoutShell = ({ children }) => {
  const { darkMode } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      darkMode ? 'gradient-bg-dark text-white' : 'gradient-bg-light text-slate-800'
    }`}>
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <AIChatbot />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AnalyticsTracker />
          <Routes>
            {/* Main Portfolio Home Route */}
            <Route
              path="/"
              element={
                <LayoutShell>
                  <HomeView />
                </LayoutShell>
              }
            />

            {/* Dynamic Blog Route */}
            <Route
              path="/blog"
              element={
                <LayoutShell>
                  <Blog />
                </LayoutShell>
              }
            />

            {/* Admin Authentication Gate */}
            <Route path="/login" element={<Login />} />

            {/* Admin Operations Portal (Secure Protected gate) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <LayoutShell>
                    <AdminDashboard />
                  </LayoutShell>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
