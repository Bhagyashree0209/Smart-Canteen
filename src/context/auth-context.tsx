'use client';

import type { User } from '@/lib/data';
import { users } from '@/lib/data';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('canteen-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('canteen-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, role: 'user' | 'admin') => {
    const foundUser = users.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('canteen-user', JSON.stringify(foundUser));
      router.push('/dashboard');
    } else {
      // In a real app, you'd show an error.
      // For this demo, we'll just log it.
      alert(`Login failed. No ${role} found with email ${email}. Try 'user@example.com' or 'admin@example.com'.`);
      console.error('Login failed');
    }
  };

  const signup = (name: string, email: string) => {
    // This is a simplified signup for demo purposes.
    const newUser: User = {
      uid: `user${Date.now()}`,
      name,
      email,
      role: 'user',
      avatarId: 'user-avatar-1'
    };
    setUser(newUser);
    localStorage.setItem('canteen-user', JSON.stringify(newUser));
    // In a real app, you'd add this user to your database.
    users.push(newUser);
    router.push('/dashboard');
  }


  const logout = () => {
    setUser(null);
    localStorage.removeItem('canteen-user');
    router.push('/login');
  };

  const value = { user, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
