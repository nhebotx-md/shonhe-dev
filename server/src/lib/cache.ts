// Cache LRU in-memory (maks 200 entri). Hanya untuk GET sukses (200).
// Hilang saat service tidur/restart — diterima sebagai batasan Fase 1.
export class LruCache {
  private map = new Map<string, { value: unknown; expiresAt: number }>();

  constructor(private maxEntries = 200) {}

  get(key: string): unknown | undefined {
    const entry = this.map.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.map.delete(key);
      return undefined;
    }
    // Segarkan urutan LRU.
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.value;
  }

  set(key: string, value: unknown, ttlSec: number): void {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, { value, expiresAt: Date.now() + ttlSec * 1000 });
    while (this.map.size > this.maxEntries) {
      const oldest = this.map.keys().next().value;
      if (oldest === undefined) break;
      this.map.delete(oldest);
    }
  }

  get size(): number {
    return this.map.size;
  }
}
