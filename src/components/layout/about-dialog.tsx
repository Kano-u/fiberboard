'use client';

import { useState } from 'react';
import { Icons } from '@/components/icons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { AboutContent } from './about-content';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';
const APP_NAME = '纤检对照台';
const APP_TAGLINE = '纤维成分与检测标准查询助手';

export function AboutDialog() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip={t('关于')} onClick={() => setOpen(true)}>
            <Icons.info />
            <span>
              <T>关于</T>
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <div className='flex items-start gap-3'>
            <div className='bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg'>
              <Icons.logo className='size-5' />
            </div>
            <div className='min-w-0 flex-1'>
              <DialogTitle className='flex flex-wrap items-center gap-2'>{APP_NAME}</DialogTitle>
              <DialogDescription className='mt-1'>{APP_TAGLINE}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <AboutContent />
      </DialogContent>
    </Dialog>
  );
}
