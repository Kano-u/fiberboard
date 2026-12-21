'use client';

import { useMemo } from 'react';
import { useAllowedRoutes, useAuth, useDeveloperAccess } from '@/components/layout/auth-provider';
import {
  hasPermission,
  isPermission,
  isRouteAllowed,
  meetsRole,
  type Role
} from '@/lib/auth/constants';
import type { DeveloperAccess } from '@/lib/developer-features';
import type { NavItem, NavGroup } from '@/types';

/** 导航项的 access 支持两种写法：permission（能力）与 role（最低角色等级）。 */
function isAllowed(item: NavItem, role: Role | undefined, allowedRoutes: string[]): boolean {
  const access = item.access;
  if (
    access?.permission &&
    (!isPermission(access.permission) || !hasPermission(role, access.permission))
  )
    return false;
  if (access?.role && !meetsRole(role, access.role)) return false;

  // '#' 是纯分组项，能否显示由子项决定
  if (item.url === '#') return true;
  return isRouteAllowed(item.url, allowedRoutes);
}

/** 综合可见性：角色权限 + 页面授权 + 服务端开发者功能开关，全部满足才显示。 */
function filterItem(
  item: NavItem,
  role: Role | undefined,
  allowedRoutes: string[],
  developer: DeveloperAccess
): NavItem | null {
  if (
    item.developerFeature &&
    (!developer.unlocked || !developer.features.includes(item.developerFeature))
  )
    return null;

  const children = (item.items ?? [])
    .map((child) => filterItem(child, role, allowedRoutes, developer))
    .filter((child): child is NavItem => child !== null);

  // 分组项没有自己的页面，子项全被隐藏时整组消失，不留死链
  if (item.url === '#') return children.length > 0 ? { ...item, items: children } : null;
  if (!isAllowed(item, role, allowedRoutes) && children.length === 0) return null;

  return { ...item, items: children };
}

export function useFilteredNavItems(items: NavItem[]) {
  const user = useAuth();
  const allowedRoutes = useAllowedRoutes();
  const developer = useDeveloperAccess();
  return useMemo(
    () =>
      items.filter((item) => {
        if (
          item.developerFeature &&
          (!developer.unlocked || !developer.features.includes(item.developerFeature))
        )
          return false;
        return isAllowed(item, user?.role, allowedRoutes);
      }),
    [items, user, allowedRoutes, developer]
  );
}

export function useFilteredNavGroups(groups: NavGroup[]) {
  const user = useAuth();
  const allowedRoutes = useAllowedRoutes();
  const developer = useDeveloperAccess();
  return useMemo(
    () =>
      groups
        .map((group) => ({
          ...group,
          items: group.items
            .map((item) => filterItem(item, user?.role, allowedRoutes, developer))
            .filter((item): item is NavItem => item !== null)
        }))
        .filter((group) => group.items.length > 0),
    [groups, user, allowedRoutes, developer]
  );
}

// Sidebar-only filter: a hidden parent takes its whole branch with it, and a parent whose
// children are all hidden disappears too rather than becoming a dead link.
export function filterSidebarHiddenNavGroups(groups: NavGroup[]): NavGroup[] {
  return groups
    .map((group) => ({
      ...group,
      items: group.items.flatMap((item): NavItem[] => {
        if (item.sidebarHidden) return [];
        const children = item.items ?? [];
        if (children.length === 0) return [item];
        const visibleChildren = children.filter((child) => !child.sidebarHidden);
        return visibleChildren.length > 0 ? [{ ...item, items: visibleChildren }] : [];
      })
    }))
    .filter((group) => group.items.length > 0);
}
