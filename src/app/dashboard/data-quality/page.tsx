import PageContainer from '@/components/layout/page-container';
import QualityDashboard from '@/features/quality/components/quality-dashboard';
import { qualityReport } from '@/features/quality/quality-data';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '数据质量看板';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  return (
    <PageContainer
      pageTitle='数据质量看板'
      pageDescription='字段填充率、检测路线缺口与待核换版条目一屏可见，帮助判断演练数据的完整度。'
    >
      <QualityDashboard report={qualityReport} />
    </PageContainer>
  );
}
