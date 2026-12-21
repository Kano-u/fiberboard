import { requireDeveloperFeature } from '@/lib/auth/developer';
import PageContainer from '@/components/layout/page-container';
import AdvancedFormPatterns from '@/features/forms/components/advanced-form-patterns';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '高级表单模式';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  await requireDeveloperFeature('forms');
  return (
    <PageContainer
      pageTitle='高级表单模式'
      pageDescription='字段联动、异步校验、动态增删行、嵌套对象、跨字段校验与表单级错误提示。'
    >
      <AdvancedFormPatterns />
    </PageContainer>
  );
}
