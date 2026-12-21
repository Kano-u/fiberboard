// ============================================================
// 开发者模式权限解析（server-only）
// ============================================================
// 只有当前会话是超级管理员，且该账号已在服务端解锁时，开发者功能才有效。
// 每次请求都重新读取账号，角色降级会立即失去访问权。
// ============================================================

import 'server-only';
import { notFound } from 'next/navigation';
import {
  DEVELOPER_FEATURE_KEYS,
  EMPTY_DEVELOPER_ACCESS,
  type DeveloperAccess,
  type DeveloperFeature
} from '@/lib/developer-features';
import type { SessionUser } from './types';
import { getSession } from './session';
import { getAccountDeveloperState } from './store';

export async function getDeveloperAccess(user: SessionUser | null): Promise<DeveloperAccess> {
  if (!user || user.role !== 'superadmin') return EMPTY_DEVELOPER_ACCESS;

  const state = await getAccountDeveloperState(user.id);
  if (!state?.unlockedAt) return EMPTY_DEVELOPER_ACCESS;

  return {
    unlocked: true,
    features: DEVELOPER_FEATURE_KEYS.filter((feature) => state.features?.[feature] === true)
  };
}

/** 页面级服务端守卫：未解锁或未开启对应功能时返回 404。 */
export async function requireDeveloperFeature(feature: DeveloperFeature): Promise<void> {
  const user = await getSession();
  const access = await getDeveloperAccess(user);
  if (!access.unlocked || !access.features.includes(feature)) notFound();
}
