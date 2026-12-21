// ============================================================
// 角色可见页面解析（server-only）
// ============================================================

import 'server-only';
import { DEVELOPER_FEATURE_META, type DeveloperAccess } from '@/lib/developer-features';
import { NON_DEVELOPER_NAV_ROUTES } from '@/lib/nav-routes';
import type { Role } from './constants';
import { getRouteAccess } from './store';

const REGULAR_ROUTES = NON_DEVELOPER_NAV_ROUTES.map((route) => route.url);
const REGULAR_ROUTE_SET = new Set(REGULAR_ROUTES);

/** 超管恒可见全部普通导航页 + 已开启的开发者功能；其余角色永远不能访问开发者页面。 */
export async function getAllowedRoutes(role: Role, developer: DeveloperAccess): Promise<string[]> {
  if (role === 'superadmin') {
    return [
      ...REGULAR_ROUTES,
      ...developer.features.map((feature) => DEVELOPER_FEATURE_META[feature].route)
    ];
  }
  // 过滤旧数据里可能残留的开发者页面授权
  return (await getRouteAccess())[role].filter((url) => REGULAR_ROUTE_SET.has(url));
}
