import { requireDeveloperFeature } from '@/lib/auth/developer';
import PageContainer from '@/components/layout/page-container';
import SheetFormDemo from '@/features/forms/components/sheet-form-demo';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '抽屉与弹窗表单';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  await requireDeveloperFeature('forms');
  return (
    <PageContainer
      pageTitle='抽屉与弹窗表单'
      pageDescription='把表单放进抽屉和弹窗，提交按钮放在面板外面。'
    >
      <SheetFormDemo />
    </PageContainer>
  );
}
