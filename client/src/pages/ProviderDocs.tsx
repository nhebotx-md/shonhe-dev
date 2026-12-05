import type { ProviderHealth, ProviderInfo } from "../../../shared/types.js";
import { StatusBadge, TryIt } from "../components/ui.js";

export default function ProviderDocs({ provider, health }: { provider: ProviderInfo; health?: ProviderHealth }) {
  const status = health?.status ?? "unknown";
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>{provider.name}</h2>
            <p>{provider.description}</p>
            <div className="card-meta" style={{ marginTop: "var(--space-md)" }}>
              <span>{provider.category}</span>
              <span>{provider.keyRequired ? "Butuh key server" : "Tanpa key"}</span>
              <span>Batas {provider.rateLimitPerMin} req/menit/IP</span>
              <StatusBadge status={status} />
            </div>
            <p style={{ marginTop: "var(--space-md)" }}>
              Sumber hulu:{" "}
              <a href={provider.docsUrl} target="_blank" rel="noreferrer">
                {provider.baseUrl}
              </a>
            </p>
          </div>
          {provider.status === "unmapped" && (
            <div className="notice" role="status">
              <p>
                Provider ini belum bisa dipetakan: {provider.unmappedReason ?? "dokumentasi tidak terbaca."}{" "}
                Endpointnya belum tersedia di proxy.
              </p>
            </div>
          )}
          {provider.tosStatus === "checked-blocked" && (
            <div className="notice" role="status">
              <p>
                Provider ini nonaktif: ketentuan layanan (ToS) provider melarang redistribusi publik.
                Endpointnya tetap terdokumentasi di sini, tapi tidak bisa dipanggil lewat proxy.
              </p>
            </div>
          )}
          {provider.endpoints.length === 0 && provider.status === "mapped" && (
            <p className="empty">Belum ada endpoint yang terverifikasi untuk provider ini.</p>
          )}
        </div>
      </section>

      {provider.endpoints.map((ep) => (
        <section className="section" key={`${ep.method} ${ep.path}`}>
          <div className="container">
            <div className="section-head">
              <h3>
                <span className="mono">{ep.method}</span> {ep.path}
              </h3>
              <p>{ep.summary}</p>
            </div>
            {ep.params.length > 0 && (
              <div className="table-wrap" style={{ marginBottom: "var(--space-lg)" }}>
                <table>
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Posisi</th>
                      <th>Wajib</th>
                      <th>Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ep.params.map((p) => (
                      <tr key={p.name}>
                        <td className="mono">{p.name}</td>
                        <td>{p.in}</td>
                        <td>{p.required ? "Ya" : "Tidak"}</td>
                        <td>
                          {p.description} <span className="mono">({p.type})</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="command cut" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-lg)" }}>
              <code>
                {ep.method} {ep.example.url || `/api/v1/${provider.id}${ep.path}`}
              </code>
            </div>
            {ep.responseNote && (
              <p style={{ marginBottom: "var(--space-lg)", color: "var(--color-muted)" }}>
                Respons: {ep.responseNote}
              </p>
            )}
            <TryIt provider={provider} endpoint={ep} />
          </div>
        </section>
      ))}
    </>
  );
}
