"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Toca uma faixa de cada vez, em loop.
 * iniciar() precisa ser chamado dentro de um toque do usuário (regra dos navegadores).
 * Depois disso, trocar() muda de faixa reaproveitando o mesmo elemento de áudio,
 * o que também funciona no Safari do iPhone.
 */
export function useMusic() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const mudoRef = useRef(false);
  const [mudo, setMudo] = useState(false);
  const [iniciada, setIniciada] = useState(false);

  useEffect(() => {
    return () => {
      audio.current?.pause();
      audio.current = null;
    };
  }, []);

  const iniciar = useCallback((faixa: string) => {
    if (!audio.current) {
      const a = new Audio();
      a.loop = true;
      a.preload = "auto";
      a.volume = 0.7;
      audio.current = a;
    }
    const a = audio.current;
    a.muted = mudoRef.current;
    a.src = `/api/media/${faixa}.mp3`;
    a.play()
      .then(() => setIniciada(true))
      .catch(() => setIniciada(false));
  }, []);

  const trocar = useCallback((faixa: string) => {
    const a = audio.current;
    if (!a) return;
    const destino = `/api/media/${faixa}.mp3`;
    if (a.src.endsWith(destino)) return;
    let v = a.volume;
    const baixar = setInterval(() => {
      v = Math.max(0, v - 0.1);
      a.volume = v; // no iPhone o volume não muda por código; a troca acontece do mesmo jeito
      if (v <= 0) {
        clearInterval(baixar);
        a.src = destino;
        a.play().catch(() => {});
        a.volume = 0.7;
      }
    }, 90);
  }, []);

  const alternarMudo = useCallback(() => {
    mudoRef.current = !mudoRef.current;
    if (audio.current) audio.current.muted = mudoRef.current;
    setMudo(mudoRef.current);
  }, []);

  return { iniciar, trocar, alternarMudo, mudo, iniciada };
}
