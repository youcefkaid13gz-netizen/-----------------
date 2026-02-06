'use client';
import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import type { UserRole } from '@/lib/types';

interface User {
  name: string;
  email: string;
  role: UserRole;
}

interface UserContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const adminUser = {
  name: 'مدير تجريبي',
  email: 'admin@example.com',
  role: 'admin' as UserRole,
};

const distributorUser = {
    name: 'موظف توزيع',
    email: 'distributor@example.com',
    role: 'distributor' as UserRole,
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((role: UserRole) => {
    const userToLogin = role === 'admin' ? adminUser : distributorUser;
    localStorage.setItem('user', JSON.stringify(userToLogin));
    setUser(userToLogin);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
