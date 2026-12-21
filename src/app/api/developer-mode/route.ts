import { NextRequest, NextResponse } from 'next/server';
import {
  exitDeveloperMode,
  setDeveloperFeature,
  unlockDeveloperMode
} from '@/features/developer/api/data';
import { getDeveloperAccess } from '@/lib/auth/developer';
import { getSession } from '@/lib/auth/session';
import type { SessionUser } from '@/lib/auth/types';
import { isDeveloperFeature } from '@/lib/developer-features';

async function requireSuperadmin(): Promise<
  { ok: true; user: SessionUser } | { ok: false; response: NextResponse }
> {
  const user = await getSession();
  if (!user)
    return { ok: false, response: NextResponse.json({ error: '请先登录' }, { status: 401 }) };
  if (user.role !== 'superadmin')
    return {
      ok: false,
      response: NextResponse.json({ error: '需要超级管理员权限' }, { status: 403 })
    };
  return { ok: true, user };
}

export async function POST() {
  const auth = await requireSuperadmin();
  if (!auth.ok) return auth.response;

  await unlockDeveloperMode(auth.user.id);
  return NextResponse.json(await getDeveloperAccess(auth.user));
}

export async function PATCH(request: NextRequest) {
  const auth = await requireSuperadmin();
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: '请求格式不正确' }, { status: 400 });
  }

  const { feature, enabled } = (body ?? {}) as { feature?: unknown; enabled?: unknown };
  if (!isDeveloperFeature(feature) || typeof enabled !== 'boolean')
    return NextResponse.json({ error: '功能项不正确' }, { status: 400 });

  const access = await getDeveloperAccess(auth.user);
  if (!access.unlocked) return NextResponse.json({ error: '开发者选项未解锁' }, { status: 403 });

  const result = await setDeveloperFeature(auth.user.id, feature, enabled);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  return NextResponse.json(await getDeveloperAccess(auth.user));
}

export async function DELETE() {
  const auth = await requireSuperadmin();
  if (!auth.ok) return auth.response;

  await exitDeveloperMode(auth.user.id);
  return NextResponse.json(await getDeveloperAccess(auth.user));
}
