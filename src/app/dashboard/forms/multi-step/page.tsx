import { requireDeveloperFeature } from '@/lib/auth/developer';
import PageContainer from '@/components/layout/page-container';
import FormsShowcasePage from '@/features/forms/components/forms-showcase-page';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '分步表单';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  await requireDeveloperFeature('forms');
  return (
    <PageContainer pageTitle='分步表单' pageDescription='多步骤向导式表单示例。'>
      <FormsShowcasePage />
    </PageContainer>
  );
}
