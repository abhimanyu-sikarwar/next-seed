"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, User, LoginCredentials } from '@/lib/api/auth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isSuperAdmin: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedUser = authAPI.getUser();
      const accessToken = authAPI.getAccessToken();
      console.log('Initializing auth...', { storedUser, accessToken });

      if (storedUser && accessToken) {
        // Verify token is still valid
        const verifyResponse = await authAPI.verifyToken(accessToken);

        if (verifyResponse.success) {
          console.log({ verifyResponse, storedUser });
          
          setUser(storedUser);
        } else {
          // Try to refresh token
          const refreshResponse = await authAPI.refreshAccessToken();

          if (refreshResponse.success) {
            console.log({ storedUser });

            setUser(storedUser);
          } else {
            // Token refresh failed, clear auth
            authAPI.clearTokens();
            authAPI.clearUser();
            setUser(null);
          }
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authAPI.login(credentials);
      console.log({ response });
      
      if (response.success && response.data) {
        setUser(response.data.user);
        return { success: true };
      }

      return { success: false, error: response.error || 'Login failed' };
    } catch (error: any) {
      return { success: false, error: error.message || 'Login failed' };
    }
  };

  const logout = async () => {
    await authAPI.logout();
    setUser(null);
    router.push('/auth/login');
  };

  const refreshAuth = async () => {
    const storedUser = authAPI.getUser();
    setUser(storedUser);
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    isSuperAdmin: user?.isSuperAdmin || false,
    login,
    logout,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
