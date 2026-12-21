import { Suspense } from 'react';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';

import PageContainer from '@/components/layout/page-container';
import { getSession } from '@/lib/auth/session';
import { meetsRole } from '@/lib/auth/constants';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import {
  OnboardingReview,
  OnboardingReviewSkeleton
} from '@/features/testing-services/components/onboarding-review';

export async function generateMetadata(): Promise<Metadata> {
  const raw = (await cookies()).get('NEXT_LOCALE')?.value;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const key = '入驻申请审核';
  return { title: (getMessages(locale) as Record<string, string>)[key] ?? key };
}

export default async function OnboardingReviewPage() {
  const user = await getSession();
  const canReview = !!user && meetsRole(user.role, 'superadmin');

  return (
    <PageContainer
      pageTitle='入驻申请审核'
      pageDescription='审核第三方检测机构的入驻申请，通过后自动上线至检测服务广场。'
      access={canReview}
    >
      {canReview && (
        <Suspense fallback={<OnboardingReviewSkeleton />}>
          <OnboardingReview />
        </Suspense>
      )}
    </PageContainer>
  );
}
