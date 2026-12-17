import { createContext, useContext } from "react";
import { CURRENT_EDITION } from "@/config/site";

export interface EditionContextValue {
  year: number;
  /** Edição já encerrada/arquivada (mostra link para as edições anteriores). */
  archived: boolean;
  /** Classe de tema aplicada no wrapper da página (ex.: "theme-cd2027"). */
  themeClass?: string;
  /** Usa o lockup oficial Community Day (com ano e região) no hero. */
  heroLockup?: boolean;
  homePath: string;
}

export const defaultEdition: EditionContextValue = {
  year: 2026,
  archived: true,
  homePath: "/",
};

export const buildEditionContext = (year: number, extra: Partial<EditionContextValue> = {}): EditionContextValue => ({
  year,
  archived: year < CURRENT_EDITION.year,
  homePath: "/",
  ...extra,
});

export const EditionContext = createContext<EditionContextValue>(defaultEdition);

export const useEdition = () => useContext(EditionContext);
