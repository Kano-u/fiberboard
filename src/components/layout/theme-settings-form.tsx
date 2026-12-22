'use client';

import { useTheme } from 'next-themes';

import { useThemeConfig } from '@/components/themes/active-theme';
import { THEMES, themeSupportsDark } from '@/components/themes/theme.config';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { startThemeTransition } from '@/lib/theme-transition';

import { T } from '@/i18n/T';
import { useTranslations } from 'next-intl';

const THEME_ITEMS = THEMES.map((theme) => ({ value: theme.value, label: theme.name }));

/** 主题设置分区：桌面设置弹窗与移动端设置页共用。 */
export function ThemeSettingsForm() {
  const t = useTranslations();
  const { activeTheme, setActiveTheme } = useThemeConfig();
  const { resolvedTheme, setTheme } = useTheme();

  const supportsDark = themeSupportsDark(activeTheme);
  const isDark = resolvedTheme === 'dark';

  function handleThemeChange(value: string | null) {
    if (value === null) return;
    setActiveTheme(value);
    if (!themeSupportsDark(value)) setTheme('light');
  }

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <span className='text-sm font-medium'>
          <T>主题</T>
        </span>
        <span className='text-muted-foreground text-xs'>
          <T>选择界面皮肤与深浅配色</T>
        </span>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='settings-skin'>
          <T>皮肤风格</T>
        </Label>
        <Select
          items={THEME_ITEMS.map((item) => ({ ...item, label: t(item.label) }))}
          value={activeTheme}
          onValueChange={handleThemeChange}
        >
          <SelectTrigger id='settings-skin' className='w-full'>
            <SelectValue placeholder={t('选择皮肤')} />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              <SelectLabel>
                <T>皮肤风格</T>
              </SelectLabel>
              {THEME_ITEMS.map((theme) => (
                <SelectItem key={theme.value} value={theme.value}>
                  {t(theme.label)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className='border-border flex items-center justify-between gap-4 rounded-lg border p-3'>
        <div className='flex flex-col gap-1'>
          <Label htmlFor='settings-dark'>
            <T>暗色模式</T>
          </Label>
          <span className='text-muted-foreground text-xs'>
            {supportsDark ? '切换界面的深浅配色' : `${t('当前主题不支持暗色模式')}`}
          </span>
        </div>
        <Switch
          id='settings-dark'
          checked={supportsDark && isDark}
          disabled={!supportsDark}
          onCheckedChange={(checked) =>
            startThemeTransition(() => setTheme(checked ? 'dark' : 'light'))
          }
        />
      </div>
    </div>
  );
}
