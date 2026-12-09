"use client";

import { motion } from "framer-motion";
import Coracao from "./Coracao";
import { ABERTURA, ASSINATURA, DESPEDIDA, FECHAMENTO, QUIZ, SAUDACAO } from "@/lib/content";

function Bloco({ children }: { children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.section>
  );
}

export default function Final({ onVerFotos }: { onVerFotos: () => void }) {
  return (
    <main className="tela mx-auto max-w-md pb-20">
      <div className="space-y-12 pt-10">
        <Bloco>
          <Coracao size={44} className="pulsar mx-auto mb-6 text-ouro" />
          <h1 className="titulo mb-5 text-center text-4xl">{SAUDACAO}</h1>
          {ABERTURA.map((p) => (
            <p key={p} className="mb-4 text-center text-lg leading-relaxed text-creme/90">
              {p}
            </p>
          ))}
        </Bloco>

        {QUIZ.map((q) => (
          <Bloco key={q.titulo}>
            <div className="mb-4 flex items-center gap-3 text-ouro">
              <span className="h-px flex-1 bg-ouro/40" />
              <h2 className="titulo text-2xl">{q.titulo}</h2>
              <span className="h-px flex-1 bg-ouro/40" />
            </div>
            {q.texto.map((p) => (
              <p key={p.slice(0, 24)} className="mb-4 text-[1.05rem] leading-relaxed text-creme/90">
                {p}
              </p>
            ))}
          </Bloco>
        ))}

        <Bloco>
          <div className="rounded-3xl bg-creme px-6 py-9 text-center text-vinho shadow-2xl">
            {FECHAMENTO.map((p) => (
              <p key={p} className="titulo mb-3 text-2xl leading-snug">
                {p}
              </p>
            ))}
            <p className="titulo mt-8 text-3xl italic">{DESPEDIDA}</p>
            <p className="mt-2 font-serif text-2xl italic">{ASSINATURA}</p>
            <Coracao size={28} className="mx-auto mt-6 text-[#b3283a]" />
          </div>
          <div className="mt-8 flex justify-center">
            <button type="button" className="botao botao-fantasma" onClick={onVerFotos}>
              Rever as nossas fotos
            </button>
          </div>
        </Bloco>
      </div>
    </main>
  );
}
