import { Instagram, Linkedin, Youtube, Mail, Globe } from "lucide-react";
import type { RegionConfig } from "@/regions/types";
import { useEdition } from "@/regions/EditionContext";

interface RegionFooterProps {
  config: RegionConfig;
}

const RegionFooter = ({ config }: RegionFooterProps) => {
  const { year } = useEdition();
  return (
  <footer className="py-16 border-t border-border bg-card">
    <div className="container max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Coluna 1: Redes Sociais */}
        <div>
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-primary mb-4">Redes Sociais</h4>
          <div className="flex gap-4 mb-6">
            {config.socialLinks.instagram && <a href={config.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram"><Instagram size={22} /></a>}
            {config.socialLinks.linkedin && <a href={config.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn"><Linkedin size={22} /></a>}
            {config.socialLinks.twitter && <a href={config.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="X (Twitter)"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>}
            {config.socialLinks.youtube && <a href={config.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube"><Youtube size={22} /></a>}
          </div>
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-primary mb-4">Contato</h4>
          <ul className="space-y-2 text-sm">
            {config.contact.email && <li>
              <a href={`mailto:${config.contact.email}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail size={16} className="shrink-0" />
                {config.contact.email}
              </a>
            </li>}
            {config.contact.website && <li>
              <a href={config.contact.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Globe size={16} className="shrink-0" />
                {config.contact.website.replace("https://www.", "")}
              </a>
            </li>}
          </ul>
        </div>

        {/* Coluna 2: User Groups */}
        <div>
          {config.userGroups.length > 0 && (
            <>
              <h4 className="text-sm font-bold font-display uppercase tracking-wider text-primary mb-4">User Groups</h4>
              <ul className="space-y-2 text-sm mb-6">
                {config.userGroups.map((ug) => (
                  <li key={ug.name}><a href={ug.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">{ug.name}</a></li>
                ))}
              </ul>
            </>
          )}
          {!!config.studentBuilderGroups?.length && (
            <>
              <h4 className="text-sm font-bold font-display uppercase tracking-wider text-primary mb-4">Student Builder Groups</h4>
              <ul className="space-y-2 text-sm">
                {config.studentBuilderGroups.map((sbg) => (
                  <li key={sbg.name}><a href={sbg.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">{sbg.name}</a></li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Coluna 3: Código de Conduta */}
        <div>
          <h4 className="text-sm font-bold font-display uppercase tracking-wider text-primary mb-4">Código de Conduta</h4>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">Nosso evento segue um código de conduta para garantir um ambiente seguro e inclusivo para todos.</p>
          <a href="https://github.com/awscommunitydaybrasil/codigo-de-conduta" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">Leia o Código de Conduta →</a>
        </div>
      </div>
      <div className="mt-12 pt-6 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">© {year} AWS Community Day Brasil — Edição {config.regionName}. Organizado pela comunidade, para a comunidade.</p>
      </div>
    </div>
  </footer>
  );
};

export default RegionFooter;
