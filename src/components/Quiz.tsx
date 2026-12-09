"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Coracao from "./Coracao";
import { QUIZ } from "@/lib/content";

function embaralhar<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
}

export default function Quiz({ onFim }: { onFim: () => void }) {
  const [i, setI] = useState(0);
  const [fase, setFase] = useState<"pergunta" | "trecho">("pergunta");
  const [erradas, setErradas] = useState<number[]>([]);
  const [revelou, setRevelou] = useState(false);

  const q = QUIZ[i];
  const ordem = useMemo(() => embaralhar(q.opcoes.map((_, k) => k)), [q]);
  const ultima = i === QUIZ.length - 1;

  function escolher(k: number) {
    if (fase !== "pergunta" || erradas.includes(k)) return;
    if (k === q.correta) {
      setFase("trecho");
      return;
    }
    setErradas((e) => [...e, k]);
    if (q.revelaNoPrimeiroErro) {
      setRevelou(true);
      setFase("trecho");
    }
  }

  function seguir() {
    if (ultima) {
      onFim();
      return;
    }
    setI(i + 1);
    setFase("pergunta");
    setErradas([]);
    setRevelou(false);
    window.scrollTo({ top: 0 });
  }

  const feitas = i + (fase === "trecho" ? 1 : 0);

  return (
    <main className="tela mx-auto flex max-w-md flex-col">
      {/* progresso */}
      <div className="mb-6 mt-2 flex items-center justify-center gap-2" aria-label={`Pergunta ${i + 1} de ${QUIZ.length}`}>
        {QUIZ.map((_, k) => (
          <Coracao key={k} size={18} className={k < feitas ? "text-ouro" : "text-creme/20"} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {fase === "pergunta" ? (
          <motion.section
            key={`p${i}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="flex flex-1 flex-col justify-center pb-8"
          >
            <p className="mb-2 text-sm uppercase tracking-widest text-ouro/80">
              Pergunta {i + 1} de {QUIZ.length}
            </p>
            <h2 className="titulo mb-8 text-3xl leading-tight">{q.pergunta}</h2>

            <div className="flex flex-col gap-3">
              {ordem.map((k) => {
                const errada = erradas.includes(k);
                return (
                  <button
                    key={k}
                    type="button"
                    disabled={errada}
                    onClick={() => escolher(k)}
                    className={`rounded-2xl border px-5 py-4 text-left text-lg transition ${
                      errada
                        ? "border-vinho-claro/60 bg-vinho-medio/30 text-creme/30 line-through"
                        : "border-ouro/40 bg-vinho-medio/60 text-creme hover:bg-vinho-claro/50 active:scale-[0.98] active:bg-vinho-claro"
                    }`}
                  >
                    {q.opcoes[k]}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {erradas.length > 0 && (
                <motion.p
                  key={erradas.length}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-2xl bg-creme/10 px-4 py-3 text-center text-base text-ouro-claro"
                  role="status"
                >
                  {q.erro}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.section>
        ) : (
          <motion.section
            key={`t${i}`}
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-1 flex-col justify-center pb-8"
          >
            {revelou ? (
              <p className="mb-4 rounded-2xl bg-creme/10 px-4 py-3 text-center text-base text-ouro-claro">{q.erro}</p>
            ) : (
              <p className="mb-4 text-center text-lg text-ouro">Acertou! 💛</p>
            )}
            <article className="rounded-3xl bg-creme px-6 py-8 text-vinho shadow-2xl">
              <h3 className="titulo mb-4 text-3xl">{q.titulo}</h3>
              {q.texto.map((p) => (
                <p key={p.slice(0, 24)} className="mb-4 text-[1.05rem] leading-relaxed last:mb-0">
                  {p}
                </p>
              ))}
            </article>
            <div className="mt-8 flex justify-center">
              <button type="button" className="botao" onClick={seguir}>
                {ultima ? "Abrir a carta completa" : "Próxima pergunta"}
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
