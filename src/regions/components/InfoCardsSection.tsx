import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import type { RegionConfig } from "@/regions/types";
import { parseTargetDate } from "@/regions/lib/date";

interface InfoCardsSectionProps {
  config: RegionConfig;
  formattedDate: string;
  past?: boolean;
}

const InfoCardsSection = ({ config, formattedDate, past = false }: InfoCardsSectionProps) => {
  const { ref, isVisible } = useScrollAnimation();

  // Format date from targetDate
  const eventDate = parseTargetDate(config.targetDate);
  const dateStr = eventDate
    ? eventDate.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Em breve";
  const venueValue = config.location.venue || "Em breve";
  const citySub = config.location.city || (config.location.venue ? "" : "Local a definir");

  const isTimeRange = /\dh/.test(config.eventTime ?? "");
  const dateValue = isTimeRange || !config.eventTime ? dateStr : config.eventTime;
  const timeSub = isTimeRange ? config.eventTime! : config.eventTime ? `Previsão: ${dateStr}` : formattedDate;

  const cards = past
    ? [
        { label: "Local", value: venueValue, sub: citySub, icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
        { label: "Realizado em", value: dateValue, sub: timeSub, icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
        ...(config.pastEvent?.photosUrl
          ? [{ label: "Galeria", value: "Veja as fotos", sub: "Ver fotos →", href: config.pastEvent.photosUrl, icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" }]
          : []),
      ]
    : [
        { label: "Local", value: venueValue, sub: citySub, icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
        { label: "Data e Hora", value: dateValue, sub: timeSub, icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
        { label: "Inscrições", value: config.registration.status, sub: config.registration.url ? "Inscreva-se" : "Fique ligado", href: config.registration.url || undefined, icon: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" },
      ];

  return (
    <section id="sobre" className="py-8 scroll-mt-16">
      <div ref={ref} className="container grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
        {cards.map((card, i) => (
          <div
            key={card.label}
            className={`rounded-lg border border-border bg-card p-6 text-center transition-all duration-700 ease-out hover:border-primary/50 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: `${i * 150}ms`, boxShadow: "var(--shadow-card)" }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary mx-auto mb-4">
              <path d={card.icon} />
            </svg>
            <h3 className="text-lg font-bold font-display text-foreground mb-1">{card.label}</h3>
            <p className="text-xl font-bold text-primary font-display">{card.value}</p>
            {card.href ? (
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center mt-3 px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors"
              >
                {card.sub}
              </a>
            ) : (
              <p className="text-sm text-muted-foreground mt-1">{card.sub}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoCardsSection;
