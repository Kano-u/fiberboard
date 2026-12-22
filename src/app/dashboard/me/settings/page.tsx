import PageContainer from '@/components/layout/page-container';
import { SettingsView } from '@/features/mobile/components/settings-view';
import { SETTINGS_SECTIONS, type SettingsPageSection } from '@/lib/settings-sections';

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SettingsPage({
  searchParams
}: {
  searchParams: Promise<{ section?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = pick(params.section);
  const initialSection: SettingsPageSection = SETTINGS_SECTIONS.includes(raw as SettingsPageSection)
    ? (raw as SettingsPageSection)
    : 'theme';

  return (
    <PageContainer pageTitle='设置' pageDescription='调整界面外观、语言与 AI 问答'>
      <SettingsView initialSection={initialSection} />
    </PageContainer>
  );
}
