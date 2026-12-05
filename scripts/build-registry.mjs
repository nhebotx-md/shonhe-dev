// Membaca mapping/*.json (hasil pemetaan subagent) dan menghasilkan
// server/src/providers/registry.generated.ts. Jangan edit hasil generate manual;
// perbaiki mapping/*.json lalu jalankan ulang `npm run build:registry`.
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const mappingDir = join(root, "mapping");
const outFile = join(root, "server", "src", "providers", "registry.generated.ts");

const files = existsSync(mappingDir)
  ? readdirSync(mappingDir).filter((f) => f.endsWith(".json")).sort()
  : [];

const providers = [];
for (const file of files) {
  const data = JSON.parse(readFileSync(join(mappingDir, file), "utf-8"));
  if (!Array.isArray(data)) {
    throw new Error(`mapping/${file} bukan array JSON`);
  }
  for (const p of data) providers.push(normalize(p, file));
}

// Normalisasi: mapping JSON boleh melewatkan field opsional; isi default di sini
// supaya hasil generate selalu cocok dengan tipe ProviderInfo.
function normalize(p, file) {
  if (typeof p !== "object" || p === null) throw new Error(`entri bukan objek di ${file}`);
  const endpoints = Array.isArray(p.endpoints) ? p.endpoints : [];
  return {
    id: String(p.id ?? ""),
    name: String(p.name ?? p.id ?? ""),
    category: p.category ?? "Lainnya",
    baseUrl: String(p.baseUrl ?? ""),
    docsUrl: String(p.docsUrl ?? p.baseUrl ?? ""),
    description: String(p.description ?? ""),
    keyRequired: Boolean(p.keyRequired),
    keyEnv: p.keyEnv ?? null,
    keyAttach: p.keyAttach ?? (p.keyRequired ? { type: "query", name: "apikey" } : null),
    rateLimitPerMin: Number.isFinite(p.rateLimitPerMin) ? p.rateLimitPerMin : 30,
    cacheTtlSec: Number.isFinite(p.cacheTtlSec) ? p.cacheTtlSec : 300,
    dailyBudget: Number.isFinite(p.dailyBudget) ? p.dailyBudget : null,
    tosStatus: ["unknown", "checked-ok", "checked-blocked"].includes(p.tosStatus) ? p.tosStatus : "unknown",
    status: p.status === "unmapped" ? "unmapped" : "mapped",
    unmappedReason: p.unmappedReason ?? null,
    endpoints: endpoints.map((e) => {
      // Normalisasi path: {id} dari docs -> :id (format allowlist proxy).
      const rawPath = String(e.path ?? "").replace(/\{(\w+)\}/g, ":$1");
      // Param key (apikey/apiKey) tidak pernah user-facing: key ditempel server.
      const params = (Array.isArray(e.params) ? e.params : []).filter(
        (param) => !(p.keyRequired && /^(apikey|api_key)$/i.test(String(param.name ?? ""))),
      );
      return {
        path: rawPath,
        method: e.method === "POST" ? "POST" : e.method === "DELETE" ? "DELETE" : "GET",
        summary: String(e.summary ?? ""),
        keyRequired: typeof e.keyRequired === "boolean" ? e.keyRequired : undefined,
        params,
        example: e.example ?? { url: "", description: "" },
        responseNote: String(e.responseNote ?? ""),
        verifiedStatus: Number.isFinite(e.verifiedStatus) ? e.verifiedStatus : null,
      };
    }),
  };
}

providers.sort((a, b) => String(a.id).localeCompare(String(b.id)));

const seen = new Set();
for (const p of providers) {
  if (!p.id || seen.has(p.id)) throw new Error(`id provider duplikat atau kosong: ${p.id}`);
  seen.add(p.id);
}

const header = `// GENERATED — jangan edit manual. Sumber: mapping/*.json
// Dibuat oleh scripts/build-registry.mjs. Jalankan \`npm run build:registry\` setelah mengubah mapping.
import type { ProviderInfo } from "../../../shared/types.js";

export const PROVIDERS: ProviderInfo[] = ${JSON.stringify(providers, null, 2)};

export const PROVIDER_MAP: Map<string, ProviderInfo> = new Map(
  PROVIDERS.map((p) => [p.id, p]),
);
`;

writeFileSync(outFile, header);
console.log(`registry.generated.ts: ${providers.length} provider dari ${files.length} file mapping (${files.join(", ") || "tidak ada file — registry kosong"})`);
