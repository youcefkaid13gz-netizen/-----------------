'use client';
import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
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

  const login = useCallback((role: UserRole) => {
    if (role === 'admin') {
      setUser(adminUser);
    } else {
      setUser(distributorUser);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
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
