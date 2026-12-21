'use client';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';

import { useTranslations } from 'next-intl';
import type { FiberStats } from '../types';
import { GoalRing, MethodBars, Sparkline } from './widgets';

import { T } from '@/i18n/T';
/** 右上卡片：收录料子（种数 + 方法数 + 阶梯趋势）。 */
export function CollectedTile({ stats, className }: { stats: FiberStats; className?: string }) {
  const t = useTranslations();
  return (
    <Card className={cn('justify-between gap-2 [--card-spacing:--spacing(3)]', className)}>
      <CardHeader>
        <CardDescription className='flex items-center gap-2'>
          <span className='bg-primary/10 text-primary flex size-6 shrink-0 items-center justify-center rounded-md'>
            <Icons.galleryVerticalEnd className='size-3.5' />
          </span>
          <T>收录料子</T>
        </CardDescription>
        <CardAction>
          <Badge
            variant='secondary'
            className='border-transparent bg-muted text-muted-foreground tabular-nums'
          >
            {t('{count} 种方法', { count: stats.methodCount })}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col gap-1'>
        <div className='flex items-baseline gap-1'>
          <span className='text-3xl font-semibold tracking-tight tabular-nums'>
            {stats.comboCount}
          </span>
          <span className='text-muted-foreground text-sm'>
            <T>种</T>
          </span>
        </div>
        <span className='text-muted-foreground text-xs'>
          {t('共 {count} 条检测条目', { count: stats.total })}
        </span>
        <Sparkline data={stats.comboSeries} className='mt-auto h-7 w-full' />
      </CardContent>
    </Card>
  );
}

/** 右中卡片：标准现行率（目标条数 + 环形占比 + 说明）。 */
export function RateTile({ stats, className }: { stats: FiberStats; className?: string }) {
  const t = useTranslations();
  return (
    <Card className={cn('gap-2 [--card-spacing:--spacing(2)]', className)}>
      <CardHeader>
        <CardTitle className='text-sm'>
          <T>标准现行率</T>
        </CardTitle>
        <CardDescription className='text-xs'>
          {t('目标 {count} 条', { count: stats.total })}
        </CardDescription>
      </CardHeader>
      <CardContent className='flex items-center gap-2'>
        <GoalRing value={stats.rate} className='max-w-[4.5rem]' />
        <p className='text-muted-foreground text-xs leading-relaxed'>
          <span className='text-foreground font-medium'>
            {t('现行 {count} 条', { count: stats.current })}
          </span>
          <br />
          {t('还剩 {count} 条待核/换版。', { count: stats.rest })}
        </p>
      </CardContent>
    </Card>
  );
}

/** 左下卡片：常用检测方法 TOP5。 */
export function MethodTile({ stats, className }: { stats: FiberStats; className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className='text-sm'>
          <T>常用检测方法</T>
        </CardTitle>
        <CardDescription className='text-xs'>
          <T>按收录条目统计</T>
        </CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col justify-center'>
        <MethodBars items={stats.methodTop} />
      </CardContent>
    </Card>
  );
}
