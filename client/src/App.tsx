import { useEffect, useState } from "react";
import type { ProviderHealth, ProviderInfo } from "../../shared/types.js";
import { apiFetch } from "./lib/api.js";
import { Footer, Header, type Theme } from "./components/ui.js";
import Home from "./pages/Home.js";
import Catalog from "./pages/Catalog.js";
import ProviderDocs from "./pages/ProviderDocs.js";
import Status from "./pages/Status.js";

type Route =
  | { name: "home" }
  | { name: "katalog" }
  | { name: "provider"; id: string }
  | { name: "status" }
  | { name: "notfound" };

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path] = raw.split("?");
  if (path === "/" || path === "") return { name: "home" };
  if (path === "/katalog") return { name: "katalog" };
  if (path === "/status") return { name: "status" };
  const m = path.match(/^\/provider\/([\w-]+)$/);
  if (m) return { name: "provider", id: m[1] };
  return { name: "notfound" };
}

function loadTheme(): Theme {
  try {
    const saved = window.localStorage.getItem("shonhe-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    /* abaikan */
  }
  return "light";
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseHash);
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [health, setHealth] = useState<ProviderHealth[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("shonhe-theme", theme);
    } catch {
      /* abaikan */
    }
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all([apiFetch("/api/v1/providers"), apiFetch("/api/v1/status")])
      .then(([prov, stat]) => {
        if (!alive) return;
        if (prov.isJson) {
          const d = prov.json as { success?: boolean; data?: ProviderInfo[] };
          if (d.success && d.data) setProviders(d.data);
        }
        if (stat.isJson) {
          const d = stat.json as { success?: boolean; data?: { providers?: ProviderHealth[] } };
          if (d.success && d.data?.providers) setHealth(d.data.providers);
        }
      })
      .catch(() => alive && setError("Katalog tidak bisa dimuat. Server mungkin sedang cold start, muat ulang halaman."))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const current = route.name === "home" ? "home" : route.name;
  const provider = route.name === "provider" ? providers.find((p) => p.id === route.id) : undefined;

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))} current={current} />
      <main>
        {loading && (
          <section className="section">
            <div className="container">
              <p>Memuat katalog…</p>
            </div>
          </section>
        )}
        {error && !loading && (
          <section className="section">
            <div className="container">
              <p className="error-text">{error}</p>
            </div>
          </section>
        )}
        {!loading && !error && route.name === "home" && <Home providers={providers} health={health} />}
        {!loading && !error && route.name === "katalog" && <Catalog providers={providers} health={health} />}
        {!loading && !error && route.name === "status" && <Status />}
        {!loading && !error && route.name === "provider" && provider && (
          <ProviderDocs provider={provider} health={health.find((h) => h.provider === provider.id)} />
        )}
        {!loading && !error && route.name === "provider" && !provider && (
          <section className="section">
            <div className="container">
              <h2>Provider tidak ditemukan.</h2>
              <p>
                Periksa ejaan id-nya, atau <a href="#/katalog">buka katalog</a>.
              </p>
            </div>
          </section>
        )}
        {!loading && !error && route.name === "notfound" && (
          <section className="section">
            <div className="container">
              <h2>Halaman tidak ditemukan.</h2>
              <p>
                <a href="#/">Kembali ke beranda</a>.
              </p>
            </div>
          </section>
        )}
      </main>
      {/* Footer baru dirender setelah data selesai dimuat: saat loading, <main>
          hanya berisi satu baris "Memuat katalog…", sehingga footer yang sudah
          tampil akan terdorong jauh ke bawah begitu konten penuh muncul — itulah
          penyebab CLS 0,39/0,24 di PageSpeed. Elemen baru yang muncul tidak
          dihitung sebagai layout shift, jadi menunda footer sampai !loading
          menghilangkan pergeseran itu tanpa mengubah tampilan akhir. */}
      {!loading && <Footer />}
    </>
  );
}
