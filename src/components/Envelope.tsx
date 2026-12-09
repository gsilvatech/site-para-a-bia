"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Coracao from "./Coracao";
import { ABERTURA, SAUDACAO } from "@/lib/content";

type Fase = "fechada" | "abrindo" | "lida";

export default function Envelope({ onAbrir, onContinuar }: { onAbrir: () => void; onContinuar: () => void }) {
  const [fase, setFase] = useState<Fase>("fechada");

  function abrir() {
    if (fase !== "fechada") return;
    onAbrir(); // começa a música dentro do toque
    setFase("abrindo");
    setTimeout(() => setFase("lida"), 2100);
  }

  const abrindo = fase === "abrindo";

  return (
    <main className="tela flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {fase !== "lida" ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-[min(86vw,360px)] aspect-[3/2]" style={{ perspective: 900 }}>
              {/* fundo do envelope */}
              <div className="absolute inset-0 rounded-md bg-[#d9c29a] shadow-2xl" />

              {/* carta saindo */}
              <motion.div
                className="absolute left-[6%] right-[6%] top-[8%] bottom-[12%] rounded-sm bg-creme shadow"
                animate={abrindo ? { y: "-55%" } : { y: 0 }}
                transition={{ delay: 1.0, duration: 0.9, ease: "easeOut" }}
              >
                <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-vinho">
                  <span className="titulo text-xl">{SAUDACAO}</span>
                  <span className="h-px w-16 bg-ouro" />
                </div>
              </motion.div>

              {/* frente do envelope (bolso) */}
              <div
                className="absolute inset-0 rounded-md bg-[#ead7b0]"
                style={{ clipPath: "polygon(0 100%, 0 0, 50% 54%, 100% 0, 100% 100%)" }}
              />

              {/* aba */}
              <motion.div
                className="absolute inset-0 rounded-md bg-[#e3cc9f]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 54%)", transformOrigin: "top", zIndex: abrindo ? 0 : 10 }}
                animate={abrindo ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              />

              {/* selo */}
              <motion.button
                type="button"
                onClick={abrir}
                aria-label="Abrir a carta"
                className="absolute left-1/2 top-[54%] z-20 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-[#c4313f] to-[#7d1423] text-creme shadow-xl ring-2 ring-[#e9a3ab]/40"
                animate={abrindo ? { scale: 1.4, opacity: 0 } : { scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Coracao size={32} className={fase === "fechada" ? "pulsar" : ""} />
              </motion.button>
            </div>

            <motion.p
              animate={{ opacity: fase === "fechada" ? 1 : 0 }}
              className="mt-10 text-center text-lg text-creme/80"
            >
              Toque no selo para abrir
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="carta"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-md rounded-3xl bg-creme px-7 py-9 text-vinho shadow-2xl"
          >
            <h2 className="titulo mb-5 text-4xl">{SAUDACAO}</h2>
            {ABERTURA.map((p) => (
              <p key={p} className="mb-4 text-lg leading-relaxed">
                {p}
              </p>
            ))}
            <div className="mt-8 flex justify-center">
              <button type="button" className="botao bg-none" style={{ background: "#6b2636", color: "#f7ecd9" }} onClick={onContinuar}>
                Ver o que guardei para você
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
