'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSettingsDialog } from '@/lib/settings-dialog-store';

/**
 * 移动端设置统一走完整页面：任何地方调用 openSettings(section)
 * 都会在这里被转成 /dashboard/me/settings?section=… 的跳转，避免出现弹窗小窗。
 */
export function MobileSettingsBridge() {
  const isMobile = useIsMobile();
  const open = useSettingsDialog((state) => state.open);
  const section = useSettingsDialog((state) => state.section);
  const setOpen = useSettingsDialog((state) => state.setOpen);
  const router = useRouter();

  useEffect(() => {
    if (!isMobile || !open) return;
    setOpen(false);
    router.push(`/dashboard/me/settings?section=${section}`);
  }, [isMobile, open, section, setOpen, router]);

  return null;
}
