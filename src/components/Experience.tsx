"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Envelope from "./Envelope";
import Stories from "./Stories";
import Quiz from "./Quiz";
import Final from "./Final";
import { useMusic } from "./useMusic";
import { FOTOS, MUSICA_FINAL, MUSICA_FOTOS } from "@/lib/content";

type Etapa = "carta" | "fotos" | "quiz" | "final";

export default function Experience() {
  const [etapa, setEtapa] = useState<Etapa>("carta");
  const musica = useMusic();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [etapa]);

  function irParaFinal() {
    musica.trocar(MUSICA_FINAL);
    setEtapa("final");
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div
          key={etapa}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {etapa === "carta" && (
            <Envelope onAbrir={() => musica.iniciar(MUSICA_FOTOS)} onContinuar={() => setEtapa("fotos")} />
          )}
          {etapa === "fotos" && <Stories fotos={FOTOS} onFim={() => setEtapa("quiz")} />}
          {etapa === "quiz" && <Quiz onFim={irParaFinal} />}
          {etapa === "final" && <Final onVerFotos={() => setEtapa("fotos")} />}
        </motion.div>
      </AnimatePresence>

      {musica.iniciada && (
        <button
          type="button"
          onClick={musica.alternarMudo}
          aria-label={musica.mudo ? "Ligar o som" : "Desligar o som"}
          className="fixed right-3 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-base opacity-70 backdrop-blur transition-colors hover:bg-black/50"
          style={{ top: "max(1.75rem, calc(env(safe-area-inset-top) + 1.25rem))" }}
        >
          {musica.mudo ? "🔇" : "🔊"}
        </button>
      )}
    </MotionConfig>
  );
}
