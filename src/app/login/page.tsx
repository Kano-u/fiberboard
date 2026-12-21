import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import LoginForm from '@/features/auth/components/login-form';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '登录';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function LoginPage() {
  const user = await getSession();
  // 游客也可以打开登录页去登录真实账号；只有真实账号才跳走
  if (user && !user.isGuest) redirect('/dashboard/standards');

  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
