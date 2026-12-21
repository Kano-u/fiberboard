'use client';

import { createContext, useContext } from 'react';
import { hasPermission, type Permission } from '@/lib/auth/constants';
import type { SessionUser } from '@/lib/auth/types';
import { EMPTY_DEVELOPER_ACCESS, type DeveloperAccess } from '@/lib/developer-features';

type AuthState = {
  user: SessionUser | null;
  allowedRoutes: string[];
  developer: DeveloperAccess;
};

const AuthContext = createContext<AuthState>({
  user: null,
  allowedRoutes: [],
  developer: EMPTY_DEVELOPER_ACCESS
});

export function AuthProvider({
  user,
  allowedRoutes,
  developer,
  children
}: {
  user: SessionUser | null;
  allowedRoutes: string[];
  developer: DeveloperAccess;
  children: React.ReactNode;
}) {
  return (
    <AuthContext.Provider value={{ user, allowedRoutes, developer }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext).user;
}

/** 当前角色可见的 /dashboard 页面（服务端按角色与开发者状态解析后下发）。 */
export function useAllowedRoutes() {
  return useContext(AuthContext).allowedRoutes;
}

/** 服务端下发的开发者模式状态：仅当前解锁的超管有效。 */
export function useDeveloperAccess() {
  return useContext(AuthContext).developer;
}

export function usePermission(permission: Permission) {
  return hasPermission(useAuth()?.role, permission);
}
