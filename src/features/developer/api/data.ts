import 'server-only';
import {
  exitAccountDeveloperMode,
  setAccountDeveloperFeature,
  unlockAccountDeveloperMode
} from '@/lib/auth/store';
import type { DeveloperFeature } from '@/lib/developer-features';

export async function unlockDeveloperMode(accountId: string): Promise<boolean> {
  return unlockAccountDeveloperMode(accountId);
}

export async function exitDeveloperMode(accountId: string): Promise<boolean> {
  return exitAccountDeveloperMode(accountId);
}

export async function setDeveloperFeature(
  accountId: string,
  feature: DeveloperFeature,
  enabled: boolean
): Promise<{ ok: true } | { ok: false; error: string }> {
  return setAccountDeveloperFeature(accountId, feature, enabled);
}
