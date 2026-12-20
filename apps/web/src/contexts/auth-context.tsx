'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import posthog from 'posthog-js';
import { apiClient } from '../lib/api-client';
import type {
  AuthUserResponse,
  LoginRequest,
  RegisterRequest,
} from '@trifusion/contracts';

interface AuthContextType {
  user: AuthUserResponse | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginRequest) => Promise<AuthUserResponse>;
  register: (data: RegisterRequest) => Promise<{ email: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function identifyUser(user: AuthUserResponse) {
  // Stable user id is the distinct id; PII stays on the person, not on events.
  posthog.identify(user.id, {
    email: user.email,
    name: `${user.firstName} ${user.lastName}`.trim(),
    is_email_verified: user.isEmailVerified,
  });
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const userData = await apiClient.auth.getMe();
      setUser(userData);
      identifyUser(userData);
    } catch {
      setUser(null);
      queryClient.clear();
    } finally {
      setIsLoading(false);
    }
  }, [queryClient]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (data: LoginRequest) => {
    setIsLoading(true);
    try {
      const response = await apiClient.auth.login(data);
      queryClient.clear();
      setUser(response.user);
      identifyUser(response.user);
      posthog.capture('user_logged_in');
      return response.user;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterRequest) => {
    setIsLoading(true);
    try {
      const response = await apiClient.auth.register(data);
      queryClient.clear();
      setUser(null);
      return { email: response.email };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiClient.auth.logout();
      posthog.capture('user_logged_out');
    } finally {
      setUser(null);
      posthog.reset();
      queryClient.clear();
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
