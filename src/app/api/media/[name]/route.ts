import { cookies } from "next/headers";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { COOKIE, verifyToken } from "@/lib/auth";

export const runtime = "nodejs";

const TIPOS: Record<string, string> = { webp: "image/webp", mp3: "audio/mpeg" };

export async function GET(req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;

  // Só nomes simples da lista: nada de "../" ou subpastas.
  const m = /^([a-z0-9-]+)\.(webp|mp3)$/.exec(name);
  if (!m) return new Response("Não encontrado", { status: 404 });

  let autorizado = false;
  try {
    autorizado = verifyToken((await cookies()).get(COOKIE)?.value);
  } catch {
    autorizado = false;
  }
  if (!autorizado) return new Response("Não autorizado", { status: 401 });

  let dados: Buffer;
  try {
    dados = await readFile(path.join(process.cwd(), "private-media", name));
  } catch {
    return new Response("Não encontrado", { status: 404 });
  }

  const total = dados.length;
  const headers: Record<string, string> = {
    "Content-Type": TIPOS[m[2]],
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=3600",
    "X-Robots-Tag": "noindex, nofollow",
  };

  // O Safari (iPhone) exige suporte a "Range" para tocar áudio.
  const range = req.headers.get("range");
  const r = range ? /^bytes=(\d*)-(\d*)$/.exec(range) : null;
  if (r && (r[1] !== "" || r[2] !== "")) {
    let inicio = r[1] === "" ? Math.max(total - Number(r[2]), 0) : Number(r[1]);
    let fim = r[1] === "" || r[2] === "" ? total - 1 : Math.min(Number(r[2]), total - 1);
    if (inicio > fim || inicio >= total) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    }
    inicio = Math.max(inicio, 0);
    fim = Math.min(fim, total - 1);
    const parte = new Uint8Array(dados.subarray(inicio, fim + 1));
    return new Response(parte, {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${inicio}-${fim}/${total}`, "Content-Length": String(parte.length) },
    });
  }

  return new Response(new Uint8Array(dados), { headers: { ...headers, "Content-Length": String(total) } });
}
