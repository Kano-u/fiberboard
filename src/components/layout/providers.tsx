'use client';
import React from 'react';
import { ActiveThemeProvider } from '@/components/themes/active-theme';
import QueryProvider from '@/components/layout/query-provider';
import { AuthProvider } from '@/components/layout/auth-provider';
import type { SessionUser } from '@/lib/auth/types';
import type { DeveloperAccess } from '@/lib/developer-features';

export default function Providers({
  activeThemeValue,
  user,
  allowedRoutes,
  developer,
  children
}: {
  activeThemeValue: string;
  user: SessionUser | null;
  allowedRoutes: string[];
  developer: DeveloperAccess;
  children: React.ReactNode;
}) {
  return (
    <AuthProvider user={user} allowedRoutes={allowedRoutes} developer={developer}>
      <ActiveThemeProvider initialTheme={activeThemeValue}>
        <QueryProvider>{children}</QueryProvider>
      </ActiveThemeProvider>
    </AuthProvider>
  );
}
