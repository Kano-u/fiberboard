import PageContainer from '@/components/layout/page-container';
import { AboutContent } from '@/components/layout/about-content';

export default function AboutPage() {
  return (
    <PageContainer pageTitle='关于' pageDescription='纤检对照台 · 纤维成分与检测标准查询助手'>
      <div className='w-full max-w-md'>
        <AboutContent />
      </div>
    </PageContainer>
  );
}
