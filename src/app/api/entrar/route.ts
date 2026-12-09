import { NextResponse } from "next/server";
import { COOKIE, COOKIE_MAX_AGE, checkPassword, createToken } from "@/lib/auth";

export const runtime = "nodejs";

// Limite simples de tentativas por IP (melhor esforço: em serverless, cada instância tem a sua memória).
const MAX_TENTATIVAS = 8;
const JANELA_MS = 10 * 60 * 1000;
const tentativas = new Map<string, { n: number; reinicia: number }>();

function ipDe(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconhecido";
}

export async function POST(req: Request) {
  const ip = ipDe(req);
  const agora = Date.now();
  const reg = tentativas.get(ip);
  if (reg && reg.reinicia > agora && reg.n >= MAX_TENTATIVAS) {
    return NextResponse.json({ ok: false, motivo: "muitas-tentativas" }, { status: 429 });
  }

  let senha = "";
  try {
    const body = (await req.json()) as { senha?: unknown };
    senha = typeof body.senha === "string" ? body.senha.slice(0, 40) : "";
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!checkPassword(senha)) {
    const atual = reg && reg.reinicia > agora ? reg : { n: 0, reinicia: agora + JANELA_MS };
    atual.n += 1;
    tentativas.set(ip, atual);
    await new Promise((r) => setTimeout(r, 400)); // atrasa quem tenta adivinhar
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  tentativas.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  return res;
}
