// Registry provider: sumber kebenaran dari mapping/*.json (generated).
// Runtime state (disabled/auto-disable) dipisah di health/checker.
import { PROVIDER_MAP, PROVIDERS } from "../providers/registry.generated.js";
import { config } from "../lib/config.js";
import type { ProviderInfo } from "../../../shared/types.js";

export function getProvider(id: string): ProviderInfo | undefined {
  return PROVIDER_MAP.get(id);
}

export function listProviders(): ProviderInfo[] {
  return PROVIDERS;
}

export function isEnvDisabled(id: string): boolean {
  return config.disabledProviders.has(id);
}

/** ToS provider melarang redistribusi publik (rencana §6.2.5) → provider nonaktif. */
export function isTosBlocked(id: string): boolean {
  return PROVIDER_MAP.get(id)?.tosStatus === "checked-blocked";
}

/** Cocokkan path request dengan endpoint di allowlist (segmen :param cocok 1 segmen). */
export function matchEndpoint(provider: ProviderInfo, method: string, path: string): ProviderInfo["endpoints"][number] | undefined {
  const reqSegments = splitPath(path);
  for (const ep of provider.endpoints) {
    if (ep.method !== method) continue;
    const epSegments = splitPath(ep.path);
    if (epSegments.length !== reqSegments.length) continue;
    let ok = true;
    for (let i = 0; i < epSegments.length; i++) {
      const e = epSegments[i];
      if (e.startsWith(":")) continue;
      if (e !== reqSegments[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return ep;
  }
  return undefined;
}

function splitPath(path: string): string[] {
  return path.split("/").filter((s) => s.length > 0);
}
