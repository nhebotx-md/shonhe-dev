// Rate limit 2 lapis (in-memory; satu instance, jadi konsisten):
// (a) global per IP, (b) per provider per IP. Jendela geser 60 detik.
export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

export class RateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private windowMs = 60_000,
    private maxPerWindow = 30,
  ) {}

  check(key: string, maxPerWindow?: number): RateLimitResult {
    const limit = maxPerWindow ?? this.maxPerWindow;
    const now = Date.now();
    const windowStart = now - this.windowMs;
    const list = (this.hits.get(key) ?? []).filter((t) => t > windowStart);
    if (list.length >= limit) {
      const oldest = list[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.hits.set(key, list);
      return { allowed: false, retryAfterSec };
    }
    list.push(now);
    this.hits.set(key, list);
    return { allowed: true, retryAfterSec: 0 };
  }
}

/** Statistik hit harian per provider (in-memory; reset saat restart/tidur). */
export class DailyCounter {
  private counts = new Map<string, { day: string; count: number }>();

  private today(): string {
    return new Date().toISOString().slice(0, 10);
  }

  hit(providerId: string): number {
    const day = this.today();
    const cur = this.counts.get(providerId);
    if (!cur || cur.day !== day) {
      this.counts.set(providerId, { day, count: 1 });
      return 1;
    }
    cur.count += 1;
    return cur.count;
  }

  get(providerId: string): number {
    const cur = this.counts.get(providerId);
    if (!cur || cur.day !== this.today()) return 0;
    return cur.count;
  }
}
