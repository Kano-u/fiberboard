import { requireDeveloperFeature } from '@/lib/auth/developer';
import PageContainer from '@/components/layout/page-container';
import DemoForm from '@/components/forms/demo-form';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '基础表单';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  await requireDeveloperFeature('forms');
  return (
    <PageContainer pageTitle='基础表单' pageDescription='覆盖各种字段类型的完整表单示例。'>
      <DemoForm />
    </PageContainer>
  );
}
