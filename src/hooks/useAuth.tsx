import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  login: (role: UserRole, details?: Partial<User>) => void;
  logout: () => void;
  schoolCode: string;
  adminPin: string;
  updateAdminPin: (newPin: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ADMIN_PIN = '41710330';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [schoolCode] = useState("KSCO24"); // Updated to match K-SCOPE
  const [adminPin, setAdminPin] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('kscope_admin_pin') || DEFAULT_ADMIN_PIN;
    }
    return DEFAULT_ADMIN_PIN;
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('kscope_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (role: UserRole, details: Partial<User> = {}) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === 'admin' ? 'Administrator' : (role === 'teacher' ? (details.name || 'Teacher User') : details.name || 'Parent User'),
      role,
      ...details
    };
    setUser(newUser);
    localStorage.setItem('kscope_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kscope_user');
    toast.success('Logged out successfully');
  };

  const updateAdminPin = (newPin: string) => {
    setAdminPin(newPin);
    localStorage.setItem('kscope_admin_pin', newPin);
    toast.success('Administrator PIN updated successfully');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, schoolCode, adminPin, updateAdminPin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};