import { requireDeveloperFeature } from '@/lib/auth/developer';
import { redirect } from 'next/navigation';

export default async function Page() {
  await requireDeveloperFeature('forms');
  redirect('/dashboard/forms/basic');
}
