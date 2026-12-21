import { mutationOptions } from '@tanstack/react-query';
import { exitDeveloperMode, setDeveloperFeature, unlockDeveloperMode } from './service';
import type { SetDeveloperFeaturePayload } from './types';

export const developerMutations = {
  unlock: () => mutationOptions({ mutationFn: unlockDeveloperMode }),
  exit: () => mutationOptions({ mutationFn: exitDeveloperMode }),
  setFeature: () =>
    mutationOptions({
      mutationFn: ({ feature, enabled }: SetDeveloperFeaturePayload) =>
        setDeveloperFeature(feature, enabled)
    })
};
