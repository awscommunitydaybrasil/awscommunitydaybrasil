import { useEffect, useState } from "react";
import { REGIONS } from "@/config/site";
import { REGION_MAPS } from "@/components/ascii-map/regionMaps.generated";
import { REGION_ASCII, REGION_ASCII_COMPACT } from "./regionAscii.generated";
import {
  HERO_ART_REDUCED_TIMING,
  HERO_ART_TIMING,
  createHeroArtOnce,
  nextHeroArtState,
  shouldAnimateHeroArt,
  shouldPlayHeroArtOnce,
  type HeroArtState,
} from "./heroArt";

interface RegionAsciiProps {
  regionName: string;
  className?: string;
}

const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Alterna letras <-> mapa. Estado inicial (e SSR) = letras; pausa com a aba oculta.
 * Com movimento reduzido toca um único ciclo (ver REDUCED_MOTION_PLAYS_ONCE) e para nas letras.
 */
const useHeroArtState = (): { state: HeroArtState; reduced: boolean } => {
  const [state, setState] = useState<HeroArtState>("letters");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    let id: number | undefined;
    // Criado uma vez por montagem: re-renders, resize e visibilidade nunca reiniciam o ciclo.
    const once = createHeroArtOnce(setState);
    const stop = () => {
      if (id !== undefined) window.clearInterval(id);
      id = undefined;
      once.pause();
    };
    const sync = () => {
      stop();
      setReduced(mq.matches);
      if (document.hidden) return;
      if (shouldPlayHeroArtOnce(mq.matches)) {
        once.start();
      } else if (shouldAnimateHeroArt(mq.matches, document.hidden)) {
        id = window.setInterval(() => setState(nextHeroArtState), HERO_ART_TIMING.HOLD_MS);
      } else if (!once.isDone()) {
        setState("letters");
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    mq.addEventListener("change", sync);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", sync);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return { state, reduced };
};

const Letters = ({ blocks, maxPx, color }: { blocks: string[][]; maxPx: number; color?: string }) => {
  const cols = Math.max(...blocks.map((b) => b[0].length));
  // 0.6em = largura de um caractere monoespaçado; cabe em (100vw - 3rem).
  const fontSize = `min(${maxPx}px, calc((100vw - 3rem) / ${cols * 0.6}))`;
  return (
    <div className="flex flex-col items-center gap-[1em] font-mono-brand font-bold" style={{ fontSize, lineHeight: 1.12, color }}>
      {blocks.map((rows, i) => (
        <pre key={i} className="m-0 font-mono-brand" style={{ lineHeight: 1.12 }}>
          {rows.join("\n")}
        </pre>
      ))}
    </div>
  );
};

const RegionMap = ({ rows, glyph, color }: { rows: string[]; glyph: string; color?: string }) => {
  const fontSize = `min(11px, calc((100vw - 3rem) / ${rows[0].length * 0.6}))`;
  // "o" = preenchimento (glifo da região), "x" = divisa entre estados (ponto mais discreto).
  const text = rows.map((r) => r.replace(/o/g, glyph).replace(/x/g, "·"));
  return (
    <pre className="m-0 font-mono-brand" style={{ fontSize, lineHeight: 1, color }}>
      {text.join("\n")}
    </pre>
  );
};

/**
 * Arte do hero regional: nome da região em ASCII alternando com o mapa ASCII da região (decorativo).
 * O nome real fica em um <h1> visualmente oculto. Todas as camadas ocupam a mesma célula de um grid,
 * então o contêiner tem o tamanho da maior e nada se move na troca (sem layout shift).
 */
const RegionAscii = ({ regionName, className = "" }: RegionAsciiProps) => {
  const { state, reduced } = useHeroArtState();
  const region = REGIONS.find((r) => r.name === regionName);
  const blocks = REGION_ASCII[regionName];
  const compact = REGION_ASCII_COMPACT[regionName];
  const map = region ? REGION_MAPS[region.slug] : undefined;
  if (!blocks || !compact) {
    return <h1 className={`font-mono-brand text-5xl font-bold ${className}`}>{regionName}</h1>;
  }
  const color = region?.mapColor;
  const layer = (visible: boolean): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transition: reduced
      ? `opacity ${HERO_ART_REDUCED_TIMING.FADE_MS}ms ease-in-out`
      : `opacity ${HERO_ART_TIMING.FADE_MS}ms steps(${HERO_ART_TIMING.FADE_STEPS}, end)`,
  });
  const cell = "col-start-1 row-start-1 flex items-center justify-center";
  return (
    <div className={className}>
      <h1 className="sr-only">{regionName}</h1>
      <div aria-hidden="true" className="grid place-items-center">
        <div className={`${cell} hidden md:flex`} style={layer(state === "letters")}>
          <Letters blocks={blocks} maxPx={20} color={color} />
        </div>
        <div className={`${cell} md:hidden`} style={layer(state === "letters")}>
          <Letters blocks={compact} maxPx={22} color={color} />
        </div>
        {map && region && (
          <div className={cell} style={layer(state === "map")}>
            <RegionMap rows={map} glyph={region.glyph} color={color} />
          </div>
        )}
      </div>
    </div>
  );
};

export default RegionAscii;
