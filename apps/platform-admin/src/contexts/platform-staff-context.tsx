'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export type PlatformRole =
  | 'SUPERADMIN'
  | 'PLATFORM_ADMIN'
  | 'ANALYST'
  | 'SUPPORT_AGENT';

export interface PlatformStaff {
  id: string;
  role: PlatformRole;
}

interface PlatformStaffState {
  staff: PlatformStaff | null;
  isLoading: boolean;
  statusCode: number | null;
  errorMessage: string | null;
  refresh: () => Promise<void>;
}

const PlatformStaffContext = createContext<PlatformStaffState | undefined>(undefined);

async function loadStaff(): Promise<{ staff: PlatformStaff | null; statusCode: number | null }> {
  const response = await fetch('/api/backend/platform/v1/me', {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) return { staff: null, statusCode: response.status };

  const value: unknown = await response.json();
  const staffId =
    value && typeof value === 'object'
      ? ('userId' in value && typeof (value as { userId: unknown }).userId === 'string'
        ? (value as { userId: string }).userId
        : 'id' in value && typeof (value as { id: unknown }).id === 'string'
          ? (value as { id: string }).id
          : null)
      : null;

  if (
    !value ||
    typeof value !== 'object' ||
    !staffId ||
    !('role' in value) ||
    !['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST', 'SUPPORT_AGENT'].includes(String((value as { role: unknown }).role))
  ) {
    throw new Error('Platform staff API returned an invalid identity');
  }
  return { staff: { id: staffId, role: (value as { role: PlatformRole }).role }, statusCode: null };
}

export function PlatformStaffProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [staff, setStaff] = useState<PlatformStaff | null>(null);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(pathname !== '/login');

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await loadStaff();
      setStaff(result.staff);
      setStatusCode(result.statusCode);
      setErrorMessage(null);
    } catch (error) {
      setStaff(null);
      setStatusCode(502);
      setErrorMessage(error instanceof Error ? error.message : 'Platform identity could not be verified.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (pathname === '/login') {
      return;
    }
    void refresh();
  }, [pathname, refresh]);

  return (
    <PlatformStaffContext.Provider value={{ staff, isLoading: pathname !== '/login' && isLoading, statusCode, errorMessage, refresh }}>
      {children}
    </PlatformStaffContext.Provider>
  );
}

export function usePlatformStaff() {
  const context = useContext(PlatformStaffContext);
  if (!context) throw new Error('usePlatformStaff must be used within PlatformStaffProvider');
  return context;
}
