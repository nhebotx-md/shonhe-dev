// Logger kecil: satu baris JSON per kejadian, tanpa isi body/query sensitif.
export function log(level: "info" | "warn" | "error", msg: string, extra?: Record<string, unknown>): void {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    msg,
    ...(extra ?? {}),
  });
  if (level === "error") console.error(line);
  else console.log(line);
}
