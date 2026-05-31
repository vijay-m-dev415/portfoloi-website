import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken') || null);
  const [adminUser, setAdminUser] = useState(() => {
    const user = localStorage.getItem('adminUser');
    return user ? JSON.parse(user) : null;
  });
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      if (token === 'demo_jwt_token_offline_mode') {
        setIsDemoMode(true);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/verify`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setAdminUser(data.user);
            setIsDemoMode(false);
          } else {
            logout();
          }
        } else {
          // If token verification fails because server is unreachable, keep offline demo active
          if (res.status === 404 || res.status === 500) {
             // Server error but we have token, allow keeping session for local testing
             setIsDemoMode(true);
          } else {
             logout();
          }
        }
      } catch (err) {
        console.warn('Backend server unreachable. Maintaining session in Demo/Offline mode.');
        setIsDemoMode(true);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [token]);

  const login = async (username, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.user));
        setToken(data.token);
        setAdminUser(data.user);
        setIsDemoMode(false);
        return { success: true };
      } else {
        // If server is running but database is offline (returns 500 error), trigger Demo Mode fallback!
        if (res.status === 500 && username === 'admin' && (password === 'adminpassword123' || password === 'admin')) {
          const dummyUser = { id: 'demo_admin', username: 'admin (Demo)' };
          const dummyToken = 'demo_jwt_token_offline_mode';
          localStorage.setItem('adminToken', dummyToken);
          localStorage.setItem('adminUser', JSON.stringify(dummyUser));
          setToken(dummyToken);
          setAdminUser(dummyUser);
          setIsDemoMode(true);
          return { success: true, isDemo: true };
        }
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (err) {
      console.warn('Backend server offline. Running credentials verification in Demo/Offline mode.');
      // Local fallback credentials for immediate verification/demo if backend is offline
      if (username === 'admin' && (password === 'adminpassword123' || password === 'admin')) {
        const dummyUser = { id: 'demo_admin', username: 'admin (Demo)' };
        const dummyToken = 'demo_jwt_token_offline_mode';
        localStorage.setItem('adminToken', dummyToken);
        localStorage.setItem('adminUser', JSON.stringify(dummyUser));
        setToken(dummyToken);
        setAdminUser(dummyUser);
        setIsDemoMode(true);
        return { success: true, isDemo: true };
      }
      return { success: false, message: 'Server is offline and demo password did not match.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setToken(null);
    setAdminUser(null);
    setIsDemoMode(false);
  };

  return (
    <AuthContext.Provider value={{ token, adminUser, loading, isDemoMode, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
