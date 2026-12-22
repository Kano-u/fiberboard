'use client';

import { Icons } from '@/components/icons';
import { useDeveloperAccess } from '@/components/layout/auth-provider';
import { useThemeConfig } from '@/components/themes/active-theme';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSettingsDialog, type SettingsSection } from '@/lib/settings-dialog-store';
import { DeveloperSettingsSection } from '@/features/developer/components/developer-settings-section';
import AiSettingsSection from '@/features/standards/ai-settings-section';
import { SettingsDialogShittim } from './settings-dialog-shittim';
import { SettingsManageSection } from './settings-manage-section';
import { ThemeSettingsForm } from './theme-settings-form';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

const SECTIONS: { value: SettingsSection; label: string; icon: typeof Icons.palette }[] = [
  { value: 'theme', label: '主题', icon: Icons.palette },
  { value: 'ai', label: 'AI', icon: Icons.sparkles },
  { value: 'manage', label: '管理', icon: Icons.userPen }
];

export function SettingsDialog() {
  const t = useTranslations();
  const open = useSettingsDialog((state) => state.open);
  const section = useSettingsDialog((state) => state.section);
  const openSettings = useSettingsDialog((state) => state.openSettings);
  const setOpen = useSettingsDialog((state) => state.setOpen);
  const setSection = useSettingsDialog((state) => state.setSection);
  const { activeTheme } = useThemeConfig();
  const developer = useDeveloperAccess();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip={t('设置')} onClick={() => openSettings('theme')}>
            <Icons.settings />
            <span>
              <T>设置</T>
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      {activeTheme === 'shittim' ? (
        <DialogContent className='stg-dialog' showCloseButton={false}>
          <SettingsDialogShittim key={section} />
        </DialogContent>
      ) : (
        <DialogContent className='flex h-[80dvh] flex-col gap-0 overflow-hidden p-0 sm:h-[32rem] sm:max-w-2xl'>
          <DialogHeader className='px-4 pt-4 pb-3 pr-12'>
            <DialogTitle>
              <T>设置</T>
            </DialogTitle>
            <DialogDescription>
              <T>调整界面外观与 AI 问答</T>
            </DialogDescription>
          </DialogHeader>

          <Tabs
            orientation='vertical'
            value={section}
            onValueChange={(value) => setSection(value as SettingsSection)}
            className='min-h-0 min-w-0 flex-1 flex-row gap-0 overflow-hidden border-t'
          >
            <TabsList
              variant='line'
              className='h-auto w-28 shrink-0 self-stretch flex-col gap-1 border-r p-2 sm:w-32'
              aria-label={t('设置分区')}
            >
              {SECTIONS.map(({ value, label, icon: Icon }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className='w-full justify-start gap-2 px-2 py-1.5'
                >
                  <Icon />
                  <span>
                    <T>{label}</T>
                  </span>
                </TabsTrigger>
              ))}
              {developer.unlocked && (
                <TabsTrigger
                  value='developer'
                  className='mt-auto w-full justify-start gap-2 px-2 py-1.5'
                >
                  <Icons.code />
                  <span>
                    <T>开发者选项</T>
                  </span>
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent
              value='theme'
              keepMounted
              className='min-w-0 min-h-0 flex-1 overflow-y-auto p-4'
            >
              <ThemeSettingsForm />
            </TabsContent>

            <TabsContent
              value='ai'
              keepMounted
              className='min-w-0 min-h-0 flex-1 overflow-y-auto p-4'
            >
              <AiSettingsSection />
            </TabsContent>

            <TabsContent
              value='manage'
              keepMounted
              className='min-w-0 min-h-0 flex-1 overflow-y-auto p-4'
            >
              <SettingsManageSection />
            </TabsContent>

            {developer.unlocked && (
              <TabsContent value='developer' className='min-w-0 min-h-0 flex-1 overflow-y-auto p-4'>
                <DeveloperSettingsSection onExit={() => setSection('theme')} />
              </TabsContent>
            )}
          </Tabs>
        </DialogContent>
      )}
    </Dialog>
  );
}
