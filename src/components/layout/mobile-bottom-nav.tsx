'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAllowedRoutes } from '@/components/layout/auth-provider';
import { Icons } from '@/components/icons';
import { isRouteAllowed } from '@/lib/auth/constants';
import { cn } from '@/lib/utils';
import {
  AI_QUERY_PATH,
  BOARD_PATH,
  isAiQueryPath,
  isMePath,
  ME_PATH,
  rememberBoardPath,
  resolveBoardTarget
} from '@/lib/mobile-board-memory';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

/** 移动端底部导航：左侧「看板」（记忆上次位置，模块页再点回宫格），中间「AI 问答」，右侧「我的」。 */
export function MobileBottomNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const allowedRoutes = useAllowedRoutes();
  const meActive = isMePath(pathname);
  const aiQueryActive = isAiQueryPath(pathname);
  const boardActive = !meActive && !aiQueryActive;
  const showAiQuery = isRouteAllowed(AI_QUERY_PATH, allowedRoutes);

  useEffect(() => {
    rememberBoardPath(pathname);
  }, [pathname]);

  function handleBoardClick() {
    if (!boardActive) {
      router.push(resolveBoardTarget());
      return;
    }
    // 在模块页再点「看板」回到宫格页；已在宫格页时不动作
    if (pathname !== BOARD_PATH) router.push(BOARD_PATH);
  }

  function handleAiQueryClick() {
    if (!aiQueryActive) router.push(AI_QUERY_PATH);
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
      <div className={cn('grid h-14', showAiQuery ? 'grid-cols-3' : 'grid-cols-2')}>
        <button
          type='button'
          onClick={handleBoardClick}
          aria-current={boardActive ? 'page' : undefined}
          className={cn(itemClass, boardActive ? activeClass : inactiveClass)}
        >
          <Icons.dashboard className='size-5' />
          <span>
            <T>看板</T>
          </span>
        </button>
        {showAiQuery && (
          <button
            type='button'
            onClick={handleAiQueryClick}
            aria-current={aiQueryActive ? 'page' : undefined}
            className={cn(itemClass, aiQueryActive ? activeClass : inactiveClass)}
          >
            <Icons.sparkles className='size-5' />
            <span>
              <T>AI 问答</T>
            </span>
          </button>
        )}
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
