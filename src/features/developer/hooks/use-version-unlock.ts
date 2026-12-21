'use client';

import { useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { developerMutations } from '../api/queries';

/** 连续点击版本号 5 次调用服务端解锁；是否允许由服务端会话角色决定。 */
export function useVersionUnlock() {
  const router = useRouter();
  const t = useTranslations();
  const taps = useRef(0);

  const mutation = useMutation({
    ...developerMutations.unlock(),
    onSuccess: () => {
      toast.success(t('开发者选项已解锁'));
      router.refresh();
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  function handleVersionClick() {
    if (mutation.isPending) return;
    taps.current += 1;
    if (taps.current < 5) return;
    taps.current = 0;
    mutation.mutate();
  }

  return { handleVersionClick, isPending: mutation.isPending };
}
