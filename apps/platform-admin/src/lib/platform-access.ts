export type PlatformRole = 'SUPERADMIN' | 'PLATFORM_ADMIN' | 'ANALYST' | 'SUPPORT_AGENT';

const ROUTE_ACCESS: Record<string, readonly PlatformRole[]> = {
  '/': ['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST', 'SUPPORT_AGENT'],
  '/superadmin': ['SUPERADMIN'],
  '/admin': ['SUPERADMIN', 'PLATFORM_ADMIN'],
  '/analyst': ['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST'],
  '/support': ['SUPERADMIN', 'PLATFORM_ADMIN', 'SUPPORT_AGENT'],
  '/staff': ['SUPERADMIN'],
  '/flags': ['SUPERADMIN'],
  '/settings': ['SUPERADMIN'],
  '/grants': ['SUPERADMIN', 'PLATFORM_ADMIN'],
  '/health': ['SUPERADMIN', 'PLATFORM_ADMIN'],
  '/metrics': ['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST'],
  '/audit': ['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST'],
  '/analytics': ['SUPERADMIN', 'PLATFORM_ADMIN', 'ANALYST'],
  '/users': ['SUPERADMIN', 'PLATFORM_ADMIN'],
  '/workspaces': ['SUPERADMIN', 'PLATFORM_ADMIN'],
};

export function canAccessPlatformRoute(role: PlatformRole, pathname: string): boolean {
  if (pathname === '/login') return true;
  const root = '/' + pathname.split('/').filter(Boolean)[0];
  return Boolean(ROUTE_ACCESS[root]?.includes(role));
}

export function getPlatformDashboardPath(role: PlatformRole): string {
  switch (role) {
    case 'SUPERADMIN': return '/superadmin';
    case 'PLATFORM_ADMIN': return '/admin';
    case 'ANALYST': return '/analyst';
    case 'SUPPORT_AGENT': return '/support';
  }
}
