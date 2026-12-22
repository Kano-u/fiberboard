'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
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
import { setLocale } from '@/i18n/actions';
import { LOCALE_LABELS, LOCALES, type Locale } from '@/i18n/config';

import { T } from '@/i18n/T';

const LANGUAGE_ITEMS = LOCALES.map((value) => ({ value, label: LOCALE_LABELS[value as Locale] }));

/** 语言设置分区：移动端设置页使用。 */
export function LanguageSettingsForm() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleChange(value: string | null) {
    if (!value || value === locale) return;
    startTransition(async () => {
      await setLocale(value);
      router.refresh();
    });
  }

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <span className='text-sm font-medium'>
          <T>语言</T>
        </span>
        <span className='text-muted-foreground text-xs'>
          <T>选择界面显示语言</T>
        </span>
      </div>

      <div className='flex flex-col gap-2'>
        <Label htmlFor='settings-language'>
          <T>界面语言</T>
        </Label>
        <Select
          items={LANGUAGE_ITEMS}
          value={locale}
          onValueChange={handleChange}
          disabled={pending}
        >
          <SelectTrigger id='settings-language' className='w-full'>
            <SelectValue placeholder={t('选择语言')} />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              <SelectLabel>
                <T>界面语言</T>
              </SelectLabel>
              {LANGUAGE_ITEMS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
