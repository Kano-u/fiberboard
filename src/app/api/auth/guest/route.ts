import { NextRequest, NextResponse } from 'next/server';
import { safeNextPath } from '@/lib/auth/next-path';
import { applySessionCookie } from '@/lib/auth/session-cookie';
import { createSession, getGuestAccount } from '@/lib/auth/store';

/** 固定使用内置游客账号，每次登录都新建独立会话。 */
async function startGuestSession(): Promise<{
  guest: Awaited<ReturnType<typeof getGuestAccount>>;
  token: string;
}> {
  const guest = await getGuestAccount();
  const token = await createSession(guest.id);
  return { guest, token };
}

/** 游客登录（登录页按钮）：返回当前游客信息。 */
export async function POST(request: NextRequest) {
  try {
    const { guest, token } = await startGuestSession();
    const response = NextResponse.json({
      user: {
        id: guest.id,
        username: guest.username,
        displayName: guest.displayName,
        role: guest.role
      }
    });
    applySessionCookie(response, token, request);
    return response;
  } catch {
    return NextResponse.json({ error: '游客登录失败，请稍后重试' }, { status: 500 });
  }
}

/** 自动游客登录（proxy / layout 重定向入口）：建会话后回到原页面。 */
export async function GET(request: NextRequest) {
  try {
    const { token } = await startGuestSession();
    const next = safeNextPath(request.nextUrl.searchParams.get('next'), '/dashboard/overview');
    // 反向代理下 Next 的 request.nextUrl 会落到内部 localhost:3001，用相对 Location 保留外层域名。
    const response = new NextResponse(null, { status: 307, headers: { Location: next } });
    applySessionCookie(response, token, request);
    return response;
  } catch {
    return NextResponse.json({ error: '游客登录失败，请稍后重试' }, { status: 500 });
  }
}
