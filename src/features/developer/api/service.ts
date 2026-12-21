import { apiClient } from '@/lib/api-client';
import type { DeveloperAccess, DeveloperFeature } from './types';

export async function unlockDeveloperMode(): Promise<DeveloperAccess> {
  return apiClient<DeveloperAccess>('/developer-mode', { method: 'POST' });
}

export async function exitDeveloperMode(): Promise<DeveloperAccess> {
  return apiClient<DeveloperAccess>('/developer-mode', { method: 'DELETE' });
}

export async function setDeveloperFeature(
  feature: DeveloperFeature,
  enabled: boolean
): Promise<DeveloperAccess> {
  return apiClient<DeveloperAccess>('/developer-mode', {
    method: 'PATCH',
    body: JSON.stringify({ feature, enabled })
  });
}
