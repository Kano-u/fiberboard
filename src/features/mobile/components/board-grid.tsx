'use client';

import Link from 'next/link';
import { Icons } from '@/components/icons';
import { navGroups } from '@/config/nav-config';
import { filterSidebarHiddenNavGroups, useFilteredNavGroups } from '@/hooks/use-nav';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

/** 移动端看板默认页：按当前角色与开发者开关列出可见模块。 */
export function BoardGrid() {
  const t = useTranslations();
  const groups = filterSidebarHiddenNavGroups(useFilteredNavGroups(navGroups)).filter(
    (group) => group.label
  );
  const items = groups
    .flatMap((group) => group.items)
    .filter((item) => item.url.startsWith('/dashboard/'));

  return (
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4'>
      {items.map((item) => {
        const Icon = item.icon ? Icons[item.icon] : Icons.logo;
        return (
          <Link
            key={item.url}
            href={item.url}
            className='border-border bg-card hover:bg-accent/50 focus-visible:ring-ring flex flex-col items-center gap-3 rounded-xl border p-4 text-center transition-colors focus-visible:ring-2 focus-visible:outline-none'
          >
            <span className='bg-primary/10 text-primary flex size-11 items-center justify-center rounded-lg'>
              <Icon className='size-5' />
            </span>
            <span className='text-sm font-medium'>
              {t.has(item.title) ? t(item.title) : <T>{item.title}</T>}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
