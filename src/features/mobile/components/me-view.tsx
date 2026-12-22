'use client';

import Link from 'next/link';
import { Icons } from '@/components/icons';
import { useAllowedRoutes, useAuth } from '@/components/layout/auth-provider';
import { useManageEntries } from '@/components/layout/settings-manage-section';
import { isRouteAllowed, ROLE_LABELS } from '@/lib/auth/constants';
import { logout } from '@/lib/auth/logout';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

type MeEntry = {
  href: string;
  title: string;
  description: string;
  icon: typeof Icons.settings;
};

/** 移动端「我的」页：承载桌面端的账户、设置、关于。 */
export function MeView() {
  const t = useTranslations();
  const user = useAuth();
  const allowedRoutes = useAllowedRoutes();
  const manageEntries = useManageEntries();

  const entries: MeEntry[] = [
    {
      href: '/dashboard/me/settings',
      title: '设置',
      description: '主题、语言、AI 与管理',
      icon: Icons.settings
    },
    {
      href: '/dashboard/me/about',
      title: '关于',
      description: '版本信息与基础功能',
      icon: Icons.info
    }
  ];

  if (isRouteAllowed('/dashboard/notifications', allowedRoutes)) {
    entries.push({
      href: '/dashboard/notifications',
      title: '通知中心',
      description: '查看系统与业务通知',
      icon: Icons.notification
    });
  }

  for (const entry of manageEntries) {
    entries.push({
      href: entry.href,
      title: entry.title,
      description: entry.description,
      icon: entry.icon
    });
  }

  const displayName = user?.displayName
    ? t.has(user.displayName)
      ? t(user.displayName)
      : user.displayName
    : t('未登录');
  const roleLabel = user
    ? user.isGuest
      ? t('游客模式')
      : t(ROLE_LABELS[user.role])
    : t('请重新登录');

  return (
    <div className='flex flex-col gap-4'>
      <section className='border-border bg-card flex items-center gap-3 rounded-xl border p-4'>
        <span className='bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full'>
          <Icons.account className='size-5' />
        </span>
        <div className='flex min-w-0 flex-1 flex-col'>
          <span className='truncate text-base font-medium'>{displayName}</span>
          <span className='text-muted-foreground truncate text-xs'>
            {user && !user.isGuest ? `${user.username} · ${roleLabel}` : roleLabel}
          </span>
        </div>
      </section>

      <nav
        aria-label={t('账户')}
        className='border-border bg-card overflow-hidden rounded-xl border'
      >
        {entries.map((entry) => {
          const Icon = entry.icon;
          return (
            <Link
              key={entry.href}
              href={entry.href}
              className='hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-3 border-b px-4 py-3 transition-colors last:border-b-0 focus-visible:ring-2 focus-visible:outline-none'
            >
              <Icon className='text-muted-foreground size-4 shrink-0' />
              <span className='min-w-0 flex-1'>
                <span className='block text-sm font-medium'>
                  <T>{entry.title}</T>
                </span>
                <span className='text-muted-foreground block text-xs'>
                  <T>{entry.description}</T>
                </span>
              </span>
              <Icons.chevronRight className='text-muted-foreground size-4 shrink-0' />
            </Link>
          );
        })}
      </nav>

      <section className='border-border bg-card overflow-hidden rounded-xl border'>
        {user && !user.isGuest ? (
          <button
            type='button'
            onClick={logout}
            className='hover:bg-accent/50 focus-visible:ring-ring flex w-full items-center gap-3 px-4 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none'
          >
            <Icons.logout className='text-muted-foreground size-4 shrink-0' />
            <span className='text-sm font-medium'>
              <T>退出登录</T>
            </span>
          </button>
        ) : (
          <Link
            href='/login'
            className='hover:bg-accent/50 focus-visible:ring-ring flex items-center gap-3 px-4 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none'
          >
            <Icons.login className='text-muted-foreground size-4 shrink-0' />
            <span className='text-sm font-medium'>
              <T>登录</T>
            </span>
          </Link>
        )}
      </section>
    </div>
  );
}
