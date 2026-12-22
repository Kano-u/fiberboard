'use client';

import pkg from '../../../package.json';
import { useVersionUnlock } from '@/features/developer/hooks/use-version-unlock';
import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

const REPO_URL = 'https://github.com/Kano-u/fiberboard';

const FEATURES = [
  {
    icon: Icons.product,
    title: '纤检对照台',
    description: '按面料成分查检测方法、标准号与检测路线，每条依据都可追溯。'
  },
  {
    icon: Icons.sparkles,
    title: 'AI 问答',
    description: '用一句话描述面料，得到步骤化检测建议与依据。'
  }
];

/** 关于内容：桌面端关于弹窗与移动端「关于」页共用。 */
export function AboutContent() {
  const t = useTranslations();
  const { handleVersionClick, isPending } = useVersionUnlock();

  return (
    <div className='flex flex-col gap-4'>
      <button
        type='button'
        onClick={handleVersionClick}
        disabled={isPending}
        aria-label={t('版本信息')}
        className='hover:bg-muted/50 flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors disabled:cursor-wait'
      >
        <div className='flex min-w-0 flex-col gap-0.5'>
          <span className='text-sm font-medium'>
            <T>版本信息</T>
          </span>
          <span className='text-muted-foreground text-xs'>
            <T>当前安装版本</T>
          </span>
        </div>
        <Badge variant='secondary' className='font-mono tabular-nums'>
          v{pkg.version}
        </Badge>
      </button>

      <a
        href={REPO_URL}
        target='_blank'
        rel='noreferrer'
        className='text-muted-foreground hover:bg-muted/50 hover:text-foreground flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors'
      >
        <Icons.github className='size-4 shrink-0' />
        <span className='truncate'>github.com/Kano-u/fiberboard</span>
        <Icons.externalLink className='ml-auto size-3.5 shrink-0' />
      </a>

      <div className='flex flex-col gap-2'>
        <p className='text-muted-foreground text-xs font-medium tracking-wide'>
          <T>基础功能</T>
        </p>
        <ul className='flex flex-col gap-2'>
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title} className='flex gap-3 rounded-lg border p-3'>
              <Icon className='text-muted-foreground mt-0.5 size-4 shrink-0' />
              <div className='flex flex-col gap-0.5'>
                <span className='text-sm font-medium'>
                  <T>{title}</T>
                </span>
                <span className='text-muted-foreground text-xs leading-relaxed'>
                  <T>{description}</T>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
