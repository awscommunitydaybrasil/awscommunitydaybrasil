/** Ajustes da animação da arte do hero regional (letras <-> mapa). */
export const HERO_ART_TIMING = {
  /** Tempo entre trocas de estado (cada estado fica ~HOLD_MS - FADE_MS totalmente visível). */
  HOLD_MS: 5500,
  /** Duração da dissolução entre estados. */
  FADE_MS: 1000,
  /** Passos da dissolução: poucos quadros dão o efeito "terminal" e custam quase nada de CPU. */
  FADE_STEPS: 7,
} as const;

/**
 * POLÍTICA DE MOVIMENTO REDUZIDO (ponto único para alterar).
 * true  = com `prefers-reduced-motion: reduce` a animação roda UM ciclo curto por carregamento da página
 *         (letras -> mapa -> letras) e para nas letras. Sobrepõe de propósito a preferência do SO,
 *         por pedido do dono do projeto.
 * false = volta ao comportamento anterior: estático (só as letras).
 */
export const REDUCED_MOTION_PLAYS_ONCE = true;

/** Ciclo único (movimento reduzido): só dissolução suave de opacidade, ~8s no total. */
export const HERO_ART_REDUCED_TIMING = {
  /** Letras visíveis antes de ir ao mapa. */
  LETTERS_MS: 2500,
  /** Tempo até voltar às letras (inclui a dissolução). */
  MAP_MS: 4000,
  /** Dissolução suave (sem passos). */
  FADE_MS: 1500,
} as const;

/** Estados sucessivos do ciclo único e quanto esperar antes de cada troca. */
export const HERO_ART_REDUCED_STEPS: ReadonlyArray<{ delayMs: number; to: HeroArtState }> = [
  { delayMs: HERO_ART_REDUCED_TIMING.LETTERS_MS, to: "map" },
  { delayMs: HERO_ART_REDUCED_TIMING.MAP_MS, to: "letters" },
];

export type HeroArtState = "letters" | "map";

export const nextHeroArtState = (s: HeroArtState): HeroArtState => (s === "letters" ? "map" : "letters");

/** Anima (em loop) apenas se o usuário não pediu movimento reduzido e a aba está visível. */
export const shouldAnimateHeroArt = (prefersReducedMotion: boolean, documentHidden: boolean): boolean =>
  !prefersReducedMotion && !documentHidden;

/** Com movimento reduzido, toca o ciclo único (se a política permitir). */
export const shouldPlayHeroArtOnce = (prefersReducedMotion: boolean): boolean =>
  prefersReducedMotion && REDUCED_MOTION_PLAYS_ONCE;

/**
 * Executor do ciclo único, pausável e sem dependência de DOM. `start`/`pause` podem ser chamados
 * quantas vezes quiser; depois de concluído nunca reinicia.
 */
export const createHeroArtOnce = (
  onState: (s: HeroArtState) => void,
  steps: ReadonlyArray<{ delayMs: number; to: HeroArtState }> = HERO_ART_REDUCED_STEPS,
) => {
  let index = 0;
  let remaining = steps[0]?.delayMs ?? 0;
  let startedAt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const run = () => {
    if (index >= steps.length || timer !== undefined) return;
    startedAt = Date.now();
    timer = setTimeout(() => {
      timer = undefined;
      onState(steps[index].to);
      index += 1;
      if (index < steps.length) {
        remaining = steps[index].delayMs;
        run();
      }
    }, remaining);
  };
  return {
    start: run,
    pause: () => {
      if (timer === undefined) return;
      clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    },
    isDone: () => index >= steps.length,
  };
};
