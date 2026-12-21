import PageContainer from '@/components/layout/page-container';
import NotificationsPage, {
  NotificationsMarkAllAction
} from '@/features/notifications/components/notifications-page';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '通知中心';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  return (
    <PageContainer
      pageTitle='通知中心'
      pageDescription='查看并管理你的全部通知。'
      pageHeaderAction={<NotificationsMarkAllAction />}
    >
      <NotificationsPage />
    </PageContainer>
  );
}
