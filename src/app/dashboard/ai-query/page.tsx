import PageContainer from '@/components/layout/page-container';
import { hasPermission } from '@/lib/auth/constants';
import { getSession } from '@/lib/auth/session';
import { getAiConfigStatus } from '@/features/standards/api/data';
import AiQueryPanel from '@/features/standards/ai-query-panel';
import { allRows } from '@/features/standards/standards-all';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = 'AI 问答';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function Page() {
  const user = await getSession();
  const isSuperadmin = hasPermission(user?.role, 'manageUsers');
  const initialStatus = await getAiConfigStatus(isSuperadmin);

  return (
    <PageContainer flush>
      <AiQueryPanel rows={allRows} initialStatus={initialStatus} />
    </PageContainer>
  );
}
