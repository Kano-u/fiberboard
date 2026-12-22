'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { useDeveloperAccess } from '@/components/layout/auth-provider';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';
import { StgCard, StgSectionTitle, StgYesNo } from '@/components/layout/settings-shittim-parts';
import {
  DEVELOPER_FEATURE_KEYS,
  DEVELOPER_FEATURE_META,
  type DeveloperFeature
} from '@/lib/developer-features';
import { cn } from '@/lib/utils';
import { developerMutations } from '../api/queries';

function DeveloperFeatureRows({
  variant,
  enabled,
  disabled,
  onToggle
}: {
  variant: 'default' | 'shittim';
  enabled: ReadonlySet<DeveloperFeature>;
  disabled: boolean;
  onToggle: (feature: DeveloperFeature, enabled: boolean) => void;
}) {
  const t = useTranslations();

  if (variant === 'shittim') {
    return (
      <div className='flex flex-col gap-4'>
        {DEVELOPER_FEATURE_KEYS.map((feature) => {
          const meta = DEVELOPER_FEATURE_META[feature];
          const checked = enabled.has(feature);
          return (
            <div key={feature} className='flex items-center justify-between gap-4'>
              <div className='flex min-w-0 flex-col gap-0.5'>
                <span className='text-sm font-medium'>{t(meta.title)}</span>
                <span className='text-muted-foreground text-xs'>{t(meta.description)}</span>
              </div>
              <StgYesNo
                label={t(meta.title)}
                value={checked}
                disabled={disabled}
                onChange={(next) => onToggle(feature, next)}
              />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className='divide-y rounded-lg border'>
      {DEVELOPER_FEATURE_KEYS.map((feature) => {
        const meta = DEVELOPER_FEATURE_META[feature];
        const checked = enabled.has(feature);
        return (
          <div key={feature} className='flex items-center justify-between gap-4 p-3'>
            <div className='flex min-w-0 flex-col gap-0.5'>
              <span className='text-sm font-medium'>{t(meta.title)}</span>
              <span className='text-muted-foreground text-xs'>{t(meta.description)}</span>
            </div>
            <Switch
              checked={checked}
              disabled={disabled}
              aria-label={t(meta.title)}
              onCheckedChange={(next) => onToggle(feature, next)}
            />
          </div>
        );
      })}
    </div>
  );
}

/** 设置中的「开发者选项」：逐项开启开发功能，或退出开发者模式。 */
export function DeveloperSettingsSection({
  variant = 'default',
  onExit
}: {
  variant?: 'default' | 'shittim';
  onExit?: () => void;
}) {
  const t = useTranslations();
  const router = useRouter();
  const developer = useDeveloperAccess();

  // 服务端刷新后同步开关；本地只做即时反馈。
  const [serverFeatures, setServerFeatures] = useState(developer.features);
  const [enabled, setEnabled] = useState(() => new Set(developer.features));
  if (serverFeatures !== developer.features) {
    setServerFeatures(developer.features);
    setEnabled(new Set(developer.features));
  }

  const [confirmOpen, setConfirmOpen] = useState(false);

  const setFeatureMutation = useMutation({
    ...developerMutations.setFeature(),
    onSuccess: () => router.refresh(),
    onError: (error) => {
      toast.error(error.message);
      router.refresh();
    }
  });

  const exitMutation = useMutation({
    ...developerMutations.exit(),
    onSuccess: () => {
      setConfirmOpen(false);
      toast.success(t('已退出开发者模式'));
      onExit?.();
      router.refresh();
    },
    onError: (error) => toast.error(error.message)
  });

  function handleToggle(feature: DeveloperFeature, nextEnabled: boolean) {
    const previous = new Set(enabled);
    const next = new Set(enabled);
    if (nextEnabled) next.add(feature);
    else next.delete(feature);
    setEnabled(next);

    setFeatureMutation.mutate(
      { feature, enabled: nextEnabled },
      {
        onError: () => setEnabled(previous)
      }
    );
  }

  const content = (
    <>
      <p className='text-muted-foreground text-sm'>
        {t('开启后对应功能会出现在侧边栏，仅当前解锁的超级管理员可见。')}
      </p>

      {variant === 'shittim' ? (
        <StgCard title={t('开发功能')} description={t('默认全部关闭，按需逐项开启')}>
          <DeveloperFeatureRows
            variant='shittim'
            enabled={enabled}
            disabled={setFeatureMutation.isPending}
            onToggle={handleToggle}
          />
        </StgCard>
      ) : (
        <DeveloperFeatureRows
          variant='default'
          enabled={enabled}
          disabled={setFeatureMutation.isPending}
          onToggle={handleToggle}
        />
      )}

      <div
        className={cn(
          variant === 'shittim'
            ? undefined
            : 'flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between'
        )}
      >
        {variant === 'shittim' ? (
          <StgCard title={t('退出开发者模式')} description={t('重新锁定并关闭全部开发功能')}>
            <Button variant='outline' size='sm' onClick={() => setConfirmOpen(true)}>
              {t('退出开发者模式')}
            </Button>
          </StgCard>
        ) : (
          <>
            <div className='flex flex-col gap-0.5'>
              <span className='text-sm font-medium'>{t('退出开发者模式')}</span>
              <span className='text-muted-foreground text-xs'>
                {t('重新锁定并关闭全部开发功能')}
              </span>
            </div>
            <Button variant='outline' size='sm' onClick={() => setConfirmOpen(true)}>
              {t('退出开发者模式')}
            </Button>
          </>
        )}
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('退出开发者模式？')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('退出后剩余的开发功能会全部关闭并隐藏入口，再次点击版本号 5 次可重新解锁。')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('取消')}</AlertDialogCancel>
            <AlertDialogAction
              disabled={exitMutation.isPending}
              onClick={() => exitMutation.mutate()}
            >
              {t('退出')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );

  if (variant === 'shittim') {
    return (
      <>
        <StgSectionTitle>{t('开发者选项')}</StgSectionTitle>
        {content}
      </>
    );
  }

  return <div className='flex flex-col gap-4'>{content}</div>;
}
