'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import {
  isBackendEnabled,
  login as loginRequest,
  logout as logoutRequest,
  validateSession
} from '@/lib/services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

const readStoredUser = () => {
  if (typeof window === 'undefined') return null;
  try {
    const storedUser = localStorage.getItem('adminUser');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
};

const persistUser = (user) => {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem('adminUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('adminUser');
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);

  // Validasi sesi Supabase saat aplikasi dibuka kembali.
  useEffect(() => {
    if (!isBackendEnabled()) return;

    let active = true;

    validateSession()
      .then((serverUser) => {
        if (!active) return;

        if (serverUser) {
          setUser(serverUser);
          persistUser(serverUser);
        } else {
          setUser(null);
          persistUser(null);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    try {
      const result = await loginRequest(email, password);
      const userData = result.user;
      setUser(userData);
      persistUser(userData);
      return { success: true, mode: result.mode };
    } catch (error) {
      return { success: false, message: error.message || 'Email atau password salah' };
    }
  };

  const logout = () => {
    logoutRequest();
    setUser(null);
    persistUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isSupabaseMode: isBackendEnabled()
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
