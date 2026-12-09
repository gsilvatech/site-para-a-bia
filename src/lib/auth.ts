import { createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "bia_sessao";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 dias

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error("AUTH_SECRET ausente ou curta demais (mínimo 16 caracteres).");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createToken(): string {
  const exp = Math.floor(Date.now() / 1000) + COOKIE_MAX_AGE;
  const payload = `v1.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token?: string | null): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [v, exp, sig] = parts;
  if (v !== "v1") return false;
  const expNum = Number(exp);
  if (!Number.isFinite(expNum) || expNum < Date.now() / 1000) return false;
  const expected = sign(`${v}.${exp}`);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** A senha é uma data: só os dígitos importam (07/01/2024 e 07012024 valem igual). */
export function normalizePassword(s: string): string {
  return s.replace(/\D/g, "");
}

export function checkPassword(input: string): boolean {
  const expected = normalizePassword(process.env.SITE_PASSWORD ?? "");
  if (!expected) return false;
  const given = normalizePassword(input);
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
