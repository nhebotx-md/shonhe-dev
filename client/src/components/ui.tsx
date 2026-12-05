import { useState } from "react";
import type { ProviderHealth, ProviderInfo, ProviderStatus } from "../../../shared/types.js";
import { apiFetch, prettyJson } from "../lib/api.js";

export type Theme = "light" | "dark";

export function Header({ theme, onToggleTheme, current }: { theme: Theme; onToggleTheme: () => void; current: string }) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="wordmark" href="#/">
          shonhe-dev
        </a>
        <nav className="nav-links" aria-label="Navigasi utama">
          <a href="#/katalog" aria-current={current === "katalog" ? "page" : undefined}>
            Katalog
          </a>
          <a href="#/status" aria-current={current === "status" ? "page" : undefined}>
            Status
          </a>
          <button type="button" className="key key--small" onClick={onToggleTheme} aria-label="Ganti tema terang atau gelap">
            {theme === "light" ? "Gelap: console" : "Terang: cobalt"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="wordmark">shonhe-dev</p>
          <p>
            Hub API gratis tanpa apikey. Key provider disimpan di server dan tidak pernah terlihat pengunjung.
            Provider hulu adalah layanan pihak ketiga, statusnya bisa berubah sewaktu-waktu.
          </p>
        </div>
        <nav aria-label="Navigasi footer">
          <a href="#/katalog">Katalog</a>
          <a href="#/status">Status</a>
        </nav>
      </div>
    </footer>
  );
}

const STATUS_LABEL: Record<ProviderStatus, string> = {
  up: "Hidup",
  down: "Mati",
  unknown: "Belum dicek",
  disabled: "Nonaktif",
  "key-missing": "Butuh key",
};

export function StatusBadge({ status }: { status: ProviderStatus }) {
  return <span className={`status status--${status}`}>{STATUS_LABEL[status]}</span>;
}

export function ProviderCard({ provider, health }: { provider: ProviderInfo; health?: ProviderHealth }) {
  const status: ProviderStatus = health?.status ?? (provider.status === "unmapped" ? "unknown" : "unknown");
  return (
    <a className="cut provider-card" href={`#/provider/${provider.id}`}>
      <h3>{provider.name}</h3>
      <p>{provider.description}</p>
      <div className="card-meta">
        <span>{provider.category}</span>
        <span>{provider.endpoints.length} endpoint</span>
        <span>{provider.keyRequired ? "Butuh key server" : "Tanpa key"}</span>
      </div>
      <StatusBadge status={status} />
    </a>
  );
}

export function ColdStartNotice() {
  return (
    <div className="notice" role="status">
      <p>
        Server sedang bangun (cold start Render Free, sekitar 30-60 detik). Permintaanmu tetap diproses,
        mohon tunggu sebentar.
      </p>
    </div>
  );
}

export function TryIt({ provider, endpoint }: { provider: ProviderInfo; endpoint: ProviderInfo["endpoints"][number] }) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const p of endpoint.params) {
      const m = endpoint.example.url.match(new RegExp(`[?&]${p.name}=([^&]*)`));
      if (m) init[p.name] = decodeURIComponent(m[1]);
    }
    return init;
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requiredMissing = endpoint.params.some((p) => p.required && !(values[p.name] ?? "").trim());

  async function run() {
    setLoading(true);
    setSlow(false);
    setError(null);
    setResult(null);
    // Bangun URL proxy dari path + parameter yang diisi.
    // Param body (POST) dikirim sebagai JSON; param path/query masuk URL.
    let path = endpoint.path;
    const query = new URLSearchParams();
    const body: Record<string, string> = {};
    for (const p of endpoint.params) {
      const v = (values[p.name] ?? "").trim();
      if (p.in === "path") path = path.replace(`:${p.name}`, encodeURIComponent(v));
      else if (p.in === "query" && v) query.set(p.name, v);
      else if (p.in === "body" && v) body[p.name] = v;
    }
    const url = `/api/v1/${provider.id}${path}${query.toString() ? `?${query}` : ""}`;
    try {
      const out = await apiFetch(url, {
        onSlow: () => setSlow(true),
        method: endpoint.method,
        body: endpoint.method === "POST" && Object.keys(body).length > 0 ? body : undefined,
      });
      setResult(out.isJson ? prettyJson(out.json) : out.text.slice(0, 4000));
      if (!out.ok) setError(`HTTP ${out.status} dari proxy.`);
    } catch {
      setError("Tidak bisa menghubungi server. Coba lagi, mungkin server sedang cold start.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cut" style={{ padding: "var(--space-lg)" }}>
      <h3 style={{ marginBottom: "var(--space-md)" }}>Coba langsung</h3>
      <form
        className="tryit-form"
        onSubmit={(e) => {
          e.preventDefault();
          void run();
        }}
      >
        {endpoint.params.map((p) => (
          <div className="field" key={p.name}>
            <label htmlFor={`try-${p.name}`}>
              {p.name}
              {p.required ? " (wajib)" : " (opsional)"} - {p.description}
            </label>
            <input
              id={`try-${p.name}`}
              className="input"
              value={values[p.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [p.name]: e.target.value }))}
              placeholder={p.type}
            />
          </div>
        ))}
        <div>
          <button type="submit" className="key key--primary" disabled={loading || requiredMissing}>
            {loading ? "Memanggil…" : "Kirim"}
          </button>
        </div>
      </form>
      {slow && loading && (
        <div style={{ marginTop: "var(--space-md)" }}>
          <ColdStartNotice />
        </div>
      )}
      {error && (
        <p className="error-text" style={{ marginTop: "var(--space-md)" }}>
          {error}
        </p>
      )}
      {result !== null && (
        <div className="graphite" style={{ marginTop: "var(--space-md)" }}>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}
