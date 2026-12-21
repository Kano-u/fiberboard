import PageContainer from '@/components/layout/page-container';
import DeveloperPage, {
  DeveloperResetAction
} from '@/features/developer/components/developer-page';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '开发者选项';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  return (
    <PageContainer
      pageTitle='开发者选项'
      pageDescription='内部调试入口，仅在解锁后可见。'
      pageHeaderAction={<DeveloperResetAction />}
    >
      <DeveloperPage />
    </PageContainer>
  );
}
