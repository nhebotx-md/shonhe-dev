import { useState } from "react";
import type { ProviderHealth, ProviderInfo } from "../../../shared/types.js";
import { apiFetch, prettyJson } from "../lib/api.js";
import { ColdStartNotice, ProviderCard } from "../components/ui.js";

export default function Home({ providers, health }: { providers: ProviderInfo[]; health: ProviderHealth[] }) {
  const [example, setExample] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const demo = providers.find((p) => p.id === "kbbi") ?? providers.find((p) => p.endpoints.length > 0);
  const demoEndpoint = demo?.endpoints[0];
  const upCount = health.filter((h) => h.status === "up").length;

  const categories = Array.from(new Set(providers.map((p) => p.category)));

  async function runDemo() {
    if (!demo || !demoEndpoint) return;
    setLoading(true);
    setSlow(false);
    setError(null);
    try {
      const out = await apiFetch(demoEndpoint.example.url, { onSlow: () => setSlow(true) });
      setExample(out.isJson ? prettyJson(out.json) : out.text.slice(0, 2000));
      if (!out.ok) setError(`HTTP ${out.status} dari proxy.`);
    } catch {
      setError("Tidak bisa menghubungi server. Mungkin server sedang cold start, coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>API gratis, tanpa apikey.</h1>
          <p className="lead">Panggil endpoint publik lewat satu alamat, key kami yang urus.</p>
          <div className="hero-actions">
            <a className="key key--primary" href="#/katalog">
              Lihat katalog
            </a>
            <a className="key" href="#/status">
              Cek status
            </a>
          </div>
        </div>
      </section>

      {demo && demoEndpoint && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>Satu alamat, langsung jalan.</h2>
              <p>Contoh nyata dari katalog, tekan tombolnya, hasilnya muncul di bawah.</p>
            </div>
            <div className="command cut" style={{ padding: "var(--space-lg)", marginBottom: "var(--space-md)" }}>
              <code>
                GET {demoEndpoint.example.url}
              </code>
              <button type="button" className="key key--small key--primary" onClick={() => void runDemo()} disabled={loading}>
                {loading ? "Memanggil…" : "Coba sekarang"}
              </button>
            </div>
            {slow && loading && <ColdStartNotice />}
            {error && <p className="error-text">{error}</p>}
            {example !== null && (
              <div className="graphite">
                <pre>{example}</pre>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Kategori di katalog.</h2>
            <p>
              {providers.length} provider terdaftar
              {health.length > 0 ? `, ${upCount} di antaranya terpantau hidup.` : "."}
            </p>
          </div>
          <div className="grid">
            {categories.map((c) => {
              const count = providers.filter((p) => p.category === c).length;
              return (
                <a key={c} className="cut provider-card" href={`#/katalog?cat=${encodeURIComponent(c)}`}>
                  <h3>{c}</h3>
                  <p>
                    {count} provider, buka katalog untuk melihat daftarnya.
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Cara pakai, tiga langkah.</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="step-num">01</span>
              <h3>Pilih provider</h3>
              <p>Buka katalog, cari endpoint yang kamu butuhkan.</p>
            </div>
            <div className="step">
              <span className="step-num">02</span>
              <h3>Salin alamatnya</h3>
              <p>Alamat proxy sudah lengkap dengan contoh parameter.</p>
            </div>
            <div className="step">
              <span className="step-num">03</span>
              <h3>Panggil tanpa key</h3>
              <p>Tidak perlu daftar. Key ditempel server, bukan olehmu.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Jujur soal batasnya.</h2>
            <p>
              Service gratis Render tidur setelah 15 menit tanpa traffic, pengunjung pertama menunggu cold
              start sekitar 30-60 detik. Data status bisa basi saat service tidur.{" "}
              <a href="#/status">Lihat halaman status</a> untuk waktu cek terakhir tiap provider.
            </p>
          </div>
          <div className="grid">
            {providers.slice(0, 3).map((p) => (
              <ProviderCard key={p.id} provider={p} health={health.find((h) => h.provider === p.id)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
