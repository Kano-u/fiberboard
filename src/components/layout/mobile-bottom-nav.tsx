'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import {
  BOARD_PATH,
  isMePath,
  ME_PATH,
  rememberBoardPath,
  resolveBoardTarget
} from '@/lib/mobile-board-memory';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

/** 移动端底部导航：左侧「看板」（记忆上次位置，模块页再点回宫格），右侧「我的」。 */
export function MobileBottomNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const meActive = isMePath(pathname);

  useEffect(() => {
    rememberBoardPath(pathname);
  }, [pathname]);

  function handleBoardClick() {
    if (isMePath(pathname)) {
      router.push(resolveBoardTarget());
      return;
    }
    // 在模块页再点「看板」回到宫格页；已在宫格页时不动作
    if (pathname !== BOARD_PATH) router.push(BOARD_PATH);
  }

  function handleMeClick() {
    if (pathname !== ME_PATH) router.push(ME_PATH);
  }

  const itemClass =
    'flex flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors';
  const activeClass = 'text-primary';
  const inactiveClass = 'text-muted-foreground hover:text-foreground';

  return (
    <nav
      aria-label={t('移动端导航')}
      className='bg-background/95 supports-[backdrop-filter]:bg-background/80 shrink-0 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden'
    >
      <div className='grid h-14 grid-cols-2'>
        <button
          type='button'
          onClick={handleBoardClick}
          aria-current={meActive ? undefined : 'page'}
          className={cn(itemClass, meActive ? inactiveClass : activeClass)}
        >
          <Icons.dashboard className='size-5' />
          <span>
            <T>看板</T>
          </span>
        </button>
        <button
          type='button'
          onClick={handleMeClick}
          aria-current={meActive ? 'page' : undefined}
          className={cn(itemClass, meActive ? activeClass : inactiveClass)}
        >
          <Icons.account className='size-5' />
          <span>
            <T>我的</T>
          </span>
        </button>
      </div>
    </nav>
  );
}
