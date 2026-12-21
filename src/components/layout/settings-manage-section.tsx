'use client';

import { useRouter } from 'next/navigation';

import { Icons } from '@/components/icons';
import { useAllowedRoutes, useAuth } from '@/components/layout/auth-provider';
import { hasPermission, isRouteAllowed } from '@/lib/auth/constants';
import { useSettingsDialog } from '@/lib/settings-dialog-store';
import { T } from '@/i18n/T';

export type ManageEntry = {
  href: string;
  title: string;
  description: string;
  icon: typeof Icons.userPen;
};

/**
 * 设置面板「管理」分区的入口，原侧边栏的「用户与权限」。
 * 可见性跟侧边栏同一套规则：角色能力 + 页面授权。
 */
export function useManageEntries(): ManageEntry[] {
  const user = useAuth();
  const allowedRoutes = useAllowedRoutes();

  const entries: (ManageEntry & { visible: boolean })[] = [
    {
      href: '/dashboard/accounts',
      title: '用户与权限',
      description: '添加用户，设置角色与角色可见的页面',
      icon: Icons.userPen,
      visible: hasPermission(user?.role, 'manageUsers')
    }
  ];

  return entries
    .filter((entry) => entry.visible && isRouteAllowed(entry.href, allowedRoutes))
    .map(({ href, title, description, icon }) => ({ href, title, description, icon }));
}

/** 设置面板「管理」分区：入口卡片，点击后关闭弹窗并跳到对应页面。 */
export function SettingsManageSection() {
  const router = useRouter();
  const setOpen = useSettingsDialog((state) => state.setOpen);
  const entries = useManageEntries();

  if (entries.length === 0) {
    return (
      <p className='text-muted-foreground text-sm'>
        <T>当前账号没有可用的管理入口</T>
      </p>
    );
  }

  return (
    <div className='flex flex-col gap-2'>
      {entries.map(({ href, title, description, icon: Icon }) => (
        <button
          key={href}
          type='button'
          onClick={() => {
            setOpen(false);
            router.push(href);
          }}
          className='hover:bg-muted/60 focus-visible:ring-ring flex items-center gap-3 rounded-lg border p-3 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none'
        >
          <Icon className='text-muted-foreground size-4 shrink-0' />
          <span className='min-w-0 flex-1'>
            <span className='block text-sm font-medium'>
              <T>{title}</T>
            </span>
            <span className='text-muted-foreground block text-xs'>
              <T>{description}</T>
            </span>
          </span>
          <Icons.chevronRight className='text-muted-foreground size-4 shrink-0' />
        </button>
      ))}
    </div>
  );
}
