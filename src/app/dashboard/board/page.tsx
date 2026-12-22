import PageContainer from '@/components/layout/page-container';
import { BoardGrid } from '@/features/mobile/components/board-grid';

export default function BoardPage() {
  return (
    <PageContainer pageTitle='看板' pageDescription='选择要进入的模块'>
      <BoardGrid />
    </PageContainer>
  );
}
