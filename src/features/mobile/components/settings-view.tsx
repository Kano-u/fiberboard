'use client';

import { useState } from 'react';
import { Icons } from '@/components/icons';
import { useDeveloperAccess } from '@/components/layout/auth-provider';
import { SettingsManageSection } from '@/components/layout/settings-manage-section';
import { LanguageSettingsForm } from '@/components/layout/language-settings-form';
import { ThemeSettingsForm } from '@/components/layout/theme-settings-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DeveloperSettingsSection } from '@/features/developer/components/developer-settings-section';
import AiSettingsSection from '@/features/standards/ai-settings-section';
import type { SettingsPageSection } from '@/lib/settings-sections';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

const SECTIONS: { value: SettingsPageSection; label: string; icon: typeof Icons.palette }[] = [
  { value: 'theme', label: '主题', icon: Icons.palette },
  { value: 'language', label: '语言', icon: Icons.language },
  { value: 'ai', label: 'AI', icon: Icons.sparkles },
  { value: 'manage', label: '管理', icon: Icons.userPen }
];

/** 移动端完整设置页：与桌面设置弹窗共用同一批分区组件，但不套弹窗外壳。 */
export function SettingsView({ initialSection }: { initialSection: SettingsPageSection }) {
  const t = useTranslations();
  const developer = useDeveloperAccess();
  const [section, setSection] = useState<SettingsPageSection>(
    initialSection === 'developer' && !developer.unlocked ? 'theme' : initialSection
  );

  return (
    <div className='flex w-full max-w-2xl flex-col gap-4'>
      <Tabs
        value={section}
        onValueChange={(value) => setSection(value as SettingsPageSection)}
        className='gap-4'
      >
        <TabsList className='w-full justify-start overflow-x-auto' aria-label={t('设置分区')}>
          {SECTIONS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className='gap-2'>
              <Icon />
              <span>
                <T>{label}</T>
              </span>
            </TabsTrigger>
          ))}
          {developer.unlocked && (
            <TabsTrigger value='developer' className='gap-2'>
              <Icons.code />
              <span>
                <T>开发者选项</T>
              </span>
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value='theme' keepMounted>
          <div className='border-border bg-card rounded-xl border p-4'>
            <ThemeSettingsForm />
          </div>
        </TabsContent>

        <TabsContent value='language' keepMounted>
          <div className='border-border bg-card rounded-xl border p-4'>
            <LanguageSettingsForm />
          </div>
        </TabsContent>

        <TabsContent value='ai' keepMounted>
          <div className='border-border bg-card rounded-xl border p-4'>
            <AiSettingsSection />
          </div>
        </TabsContent>

        <TabsContent value='manage' keepMounted>
          <div className='border-border bg-card rounded-xl border p-4'>
            <SettingsManageSection />
          </div>
        </TabsContent>

        {developer.unlocked && (
          <TabsContent value='developer'>
            <div className='border-border bg-card rounded-xl border p-4'>
              <DeveloperSettingsSection onExit={() => setSection('theme')} />
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
