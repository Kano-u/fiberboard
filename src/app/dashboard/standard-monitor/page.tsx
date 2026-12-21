import PageContainer from '@/components/layout/page-container';
import StandardMonitorDashboard from '@/features/standard-monitor/components/standard-monitor-dashboard';
import {
  fetchStandardArticles,
  getStandardMonitorData
} from '@/features/standard-monitor/monitor-data';

import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '标准监控';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  const data = getStandardMonitorData();
  const articles = await fetchStandardArticles();

  return (
    <PageContainer
      pageTitle='标准监控'
      pageDescription='每日凌晨自动检测纤维检测标准更新，汇总标准状态变化与相关资讯。'
    >
      <StandardMonitorDashboard data={data} articles={articles} />
    </PageContainer>
  );
}
