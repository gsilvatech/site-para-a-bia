"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Coracao from "./Coracao";
import { SHOW_DATES, type Foto } from "@/lib/content";

const DURACAO = 6000; // ms por foto

function dataBonita(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

export default function Stories({ fotos, onFim }: { fotos: Foto[]; onFim: () => void }) {
  const [i, setI] = useState(0);
  const [prog, setProg] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toque = useRef({ t: 0 });
  const fim = i >= fotos.length;

  // avanço automático
  useEffect(() => {
    if (fim || pausado) return;
    const t0 = performance.now() - prog * DURACAO;
    let raf = 0;
    const tick = (t: number) => {
      const p = (t - t0) / DURACAO;
      if (p >= 1) {
        setI((x) => x + 1);
        setProg(0);
      } else {
        setProg(p);
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, pausado, fim]);

  // pré-carrega as próximas fotos
  useEffect(() => {
    for (const f of fotos.slice(i + 1, i + 3)) {
      const img = new Image();
      img.src = `/api/media/${f.src}.webp`;
    }
  }, [i, fotos]);

  function avancar() {
    setI((x) => Math.min(x + 1, fotos.length));
    setProg(0);
  }
  function voltar() {
    setI((x) => Math.max(x - 1, 0));
    setProg(0);
  }

  function aoSoltar(e: React.PointerEvent<HTMLDivElement>) {
    setPausado(false);
    if (performance.now() - toque.current.t > 260) return; // segurou: só pausou
    const { left, width } = e.currentTarget.getBoundingClientRect();
    if (e.clientX - left < width * 0.35) voltar();
    else avancar();
  }

  if (fim) {
    return (
      <main className="tela flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm">
          <Coracao size={52} className="pulsar mx-auto mb-6 text-ouro" />
          <h2 className="titulo mb-3 text-3xl">Agora é a sua vez</h2>
          <p className="mb-8 text-lg text-creme/80">
            Responda a algumas perguntas sobre nós dois. Cada acerto abre um pedacinho da minha carta.
          </p>
          <div className="flex flex-col gap-3">
            <button type="button" className="botao" onClick={onFim}>
              Começar o quiz
            </button>
            <button type="button" className="botao botao-fantasma" onClick={() => { setI(0); setProg(0); }}>
              Rever as fotos
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  const foto = fotos[i];
  const url = `/api/media/${foto.src}.webp`;

  return (
    <div
      className="fixed inset-0 select-none overflow-hidden bg-black"
      style={{ touchAction: "manipulation" }}
      onPointerDown={() => {
        toque.current.t = performance.now();
        setPausado(true);
      }}
      onPointerUp={aoSoltar}
      onPointerCancel={() => setPausado(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      <AnimatePresence mode="popLayout">
        <motion.div
          key={foto.src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* fundo desfocado, para fotos que não preenchem a tela */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={foto.legenda} className="absolute inset-0 h-full w-full object-contain" draggable={false} />
        </motion.div>
      </AnimatePresence>

      {/* barras de progresso */}
      <div className="absolute inset-x-0 top-0 z-10 flex gap-1 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        {fotos.map((f, k) => (
          <div key={f.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
            <div className="h-full bg-white" style={{ width: k < i ? "100%" : k === i ? `${prog * 100}%` : "0%" }} />
          </div>
        ))}
      </div>

      {/* legenda */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 text-center">
        <p className="titulo text-2xl leading-snug text-white">{foto.legenda}</p>
        {SHOW_DATES && <p className="mt-1 text-sm text-white/70">{dataBonita(foto.data)}</p>}
      </div>
    </div>
  );
}
