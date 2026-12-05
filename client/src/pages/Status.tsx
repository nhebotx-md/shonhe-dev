import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api.js";
import { ColdStartNotice, StatusBadge } from "../components/ui.js";
import type { ProviderHealth } from "../../../shared/types.js";

interface StatusData {
  generatedAt: string;
  note: string;
  providers: ProviderHealth[];
}

function formatTime(iso: string | null): string {
  if (!iso) return "-";
  const d = new Date(iso);
  return d.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
}

export default function Status() {
  const [data, setData] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    apiFetch("/api/v1/status", { onSlow: () => alive && setSlow(true) })
      .then((out) => {
        if (!alive) return;
        if (out.isJson && (out.json as { success?: boolean }).success) {
          setData((out.json as { data: StatusData }).data);
        } else {
          setError("Status tidak bisa dimuat.");
        }
      })
      .catch(() => alive && setError("Tidak bisa menghubungi server."))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>Status provider.</h2>
          <p>
            Kesehatan tiap provider dari health check terakhir. Saat service tidur, health check ikut
            berhenti. Kolom terakhir dicek menunjukkan seberapa segar datanya.
          </p>
        </div>
        {loading && <p>Memuat status…</p>}
        {slow && loading && <ColdStartNotice />}
        {error && <p className="error-text">{error}</p>}
        {data && (
          <>
            <p style={{ marginBottom: "var(--space-lg)", color: "var(--color-muted)" }}>
              Dibuat {formatTime(data.generatedAt)} (WIB).
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>Status</th>
                    <th>Terakhir dicek</th>
                    <th>Latensi</th>
                    <th>Hit hari ini</th>
                    <th>Gagal beruntun</th>
                  </tr>
                </thead>
                <tbody>
                  {data.providers.map((p) => (
                    <tr key={p.provider} className={p.status === "down" ? "row--hl" : undefined}>
                      <td className="mono">{p.provider}</td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="mono">{formatTime(p.lastChecked)}</td>
                      <td className="mono">{p.latencyMs === null ? "-" : `${p.latencyMs} ms`}</td>
                      <td className="mono">{p.hitsToday}</td>
                      <td className="mono">{p.consecutiveFailures}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
