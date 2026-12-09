"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Coracao from "./Coracao";
import { DICA_ERRO, DICA_SENHA } from "@/lib/content";

function mascara(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

export default function Gate() {
  const router = useRouter();
  const [valor, setValor] = useState("");
  const [msg, setMsg] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (carregando || valor.replace(/\D/g, "").length < 8) return;
    setCarregando(true);
    setMsg("");
    try {
      const r = await fetch("/api/entrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senha: valor }),
      });
      if (r.ok) {
        router.refresh();
        return;
      }
      setMsg(r.status === 429 ? "Calma, meu bem. Espere um pouquinho e tente de novo 💛" : DICA_ERRO);
      setTentativa((t) => t + 1);
    } catch {
      setMsg("Sem conexão agora. Tente de novo em instantes.");
    }
    setCarregando(false);
  }

  return (
    <main className="tela flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-sm"
      >
        <Coracao size={56} className="pulsar mx-auto mb-6 text-ouro" />
        <h1 className="titulo mb-3 text-3xl text-creme">Uma carta para você</h1>
        <p className="mb-8 text-base text-creme/80">{DICA_SENHA}</p>

        <form onSubmit={enviar} className="flex flex-col items-center gap-4">
          <input
            key={tentativa}
            value={valor}
            onChange={(e) => setValor(mascara(e.target.value))}
            inputMode="numeric"
            autoComplete="off"
            placeholder="dd/mm/aaaa"
            aria-label="Data"
            aria-invalid={!!msg}
            className={`w-full rounded-2xl border border-ouro/50 bg-vinho-medio/70 px-5 py-4 text-center text-2xl tracking-widest text-creme outline-none placeholder:text-creme/30 focus:border-ouro ${
              tentativa > 0 && msg ? "tremer" : ""
            }`}
          />
          <p role="status" className="min-h-12 text-sm text-ouro-claro">
            {msg}
          </p>
          <button type="submit" className="botao w-full" disabled={carregando || valor.replace(/\D/g, "").length < 8}>
            {carregando ? "Abrindo…" : "Abrir"}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
