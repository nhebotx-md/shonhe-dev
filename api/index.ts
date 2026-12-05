// Vercel Serverless Function: aplikasi Express sebagai handler Node.
// Vercel me-rewrite /api/* dan /healthz ke function ini (lihat vercel.json);
// file statis frontend disajikan Vercel dari client/dist dan tidak pernah
// sampai ke function. Jangan tambahkan listen / setInterval di sini.
import type { Request, Response } from "express";
import app from "../server/src/app.js";

export default function handler(req: Request, res: Response): void {
  app(req, res);
}
