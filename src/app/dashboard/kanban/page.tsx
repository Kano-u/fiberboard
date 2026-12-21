import { requireDeveloperFeature } from '@/lib/auth/developer';
import KanbanViewPage from '@/features/kanban/components/kanban-view-page';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '任务看板';
  return { title: getMessages(locale)[key] ?? key };
}

export default async function page() {
  await requireDeveloperFeature('kanban');
  return <KanbanViewPage />;
}
