import PageContainer from '@/components/layout/page-container';
import { MeView } from '@/features/mobile/components/me-view';

export default function MePage() {
  return (
    <PageContainer pageTitle='我的'>
      <MeView />
    </PageContainer>
  );
}
