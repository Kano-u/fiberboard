import type { DeveloperAccess, DeveloperFeature } from '@/lib/developer-features';

export type { DeveloperAccess, DeveloperFeature };

export type SetDeveloperFeaturePayload = {
  feature: DeveloperFeature;
  enabled: boolean;
};
