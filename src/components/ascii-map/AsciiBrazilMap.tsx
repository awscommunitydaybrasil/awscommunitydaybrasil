import { Link } from "react-router-dom";
import { REGIONS, regionPath } from "@/config/site";
import { BRAZIL_MASK, LETTER_TO_REGION, MARKER_ANCHOR, MASK_COLS } from "./brazilMask";

const BY_SLUG = Object.fromEntries(REGIONS.map((r) => [r.slug, r]));

/** Agrupa células consecutivas da mesma região para gerar poucos <span>. */
const buildRuns = (row: string) => {
  const runs: { slug: string | null; text: string }[] = [];
  for (const ch of row) {
    const slug = LETTER_TO_REGION[ch] ?? null;
    const last = runs[runs.length - 1];
    const glyph = slug ? BY_SLUG[slug].glyph : " ";
    if (last && last.slug === slug) last.text += glyph;
    else runs.push({ slug, text: glyph });
  }
  return runs;
};

const AsciiBrazilMap = () => {
  const fontSize = `min(16px, calc((100vw - 3rem) / ${MASK_COLS * 0.6}))`;

  return (
    <div>
      <div className="flex justify-center overflow-hidden">
        <div className="relative font-mono-brand" style={{ fontSize, lineHeight: 1 }}>
          <pre aria-hidden="true" className="m-0 font-mono-brand" style={{ lineHeight: 1 }}>
            {BRAZIL_MASK.map((row, i) => (
              <div key={i}>
                {buildRuns(row).map((run, j) => (
                  <span key={j} style={run.slug ? { color: BY_SLUG[run.slug].mapColor } : undefined}>
                    {run.text}
                  </span>
                ))}
              </div>
            ))}
          </pre>
          {REGIONS.map(({ slug, name }) => {
            const { row, col } = MARKER_ANCHOR[slug];
            return (
              <span
                key={slug}
                className="absolute"
                style={{ left: `${col + 0.5}ch`, top: `${row + 0.5}em`, transform: "translate(-50%, -50%)" }}
              >
                <Link
                  to={regionPath(slug)}
                  aria-label={`Edição ${name} — Em breve`}
                  style={{ fontSize: "max(0.8em, 9px)" }}
                  className="block whitespace-nowrap rounded-[1px] border border-[#231F20] bg-[#FF9900] px-[0.6em] py-[0.25em] font-bold text-[#231F20] shadow-[0_0_0_0.15em_#231F20] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[0.3em] focus-visible:outline-white"
                >
                  Em breve
                </Link>
              </span>
            );
          })}
        </div>
      </div>
      <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {REGIONS.map(({ slug, name, mapColor }) => (
          <li key={slug}>
            <Link
              to={regionPath(slug)}
              aria-label={`Edição ${name} — Em breve`}
              className="flex items-center justify-between border border-border px-3 py-2 font-mono-brand text-sm transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span style={{ color: mapColor }}>{name}</span>
              <span className="bg-[#FF9900] px-2 py-0.5 text-xs font-bold text-[#231F20]">Em breve</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AsciiBrazilMap;
