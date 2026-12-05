import { useMemo, useState } from "react";
import type { ProviderHealth, ProviderInfo } from "../../../shared/types.js";
import { ProviderCard } from "../components/ui.js";

const CATEGORIES: Array<ProviderInfo["category"] | "Semua"> = [
  "Semua",
  "AI",
  "Downloader",
  "Tools",
  "Data Indonesia",
  "Islami",
  "Cuaca & Gempa",
  "WhatsApp",
  "Lainnya",
];

export default function Catalog({ providers, health }: { providers: ProviderInfo[]; health: ProviderHealth[] }) {
  const initialCat = new URLSearchParams(window.location.hash.split("?")[1] ?? "").get("cat");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>(initialCat ?? "Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return providers.filter((p) => {
      if (cat !== "Semua" && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [providers, query, cat]);

  const healthMap = new Map(health.map((h) => [h.provider, h]));

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>Katalog provider.</h2>
          <p>
            {filtered.length} dari {providers.length} provider. Status diperbarui oleh health check berkala.
          </p>
        </div>
        <div className="toolbar">
          <input
            className="input"
            type="search"
            placeholder="Cari provider…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari provider"
          />
          <div className="chip-row" role="group" aria-label="Filter kategori">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="chip"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <p className="empty">Tidak ada provider yang cocok. Coba kata kunci atau kategori lain.</p>
        ) : (
          <div className="grid">
            {filtered.map((p) => (
              <ProviderCard key={p.id} provider={p} health={healthMap.get(p.id)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
