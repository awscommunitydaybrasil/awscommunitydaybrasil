import { useEffect } from "react";
import { Link } from "react-router-dom";
import AsciiBrazilMap from "@/components/ascii-map/AsciiBrazilMap";
import CommunityDayLockup from "@/components/brand/CommunityDayLockup";
import PixelMosaic from "@/components/brand/PixelMosaic";
import SeoHead from "@/components/SeoHead";
import { SITE_URL } from "@/config/site";

const Home = () => {
  const canonicalUrl = `${SITE_URL}/`;
  const ogImage = {
    url: `${SITE_URL}/og/home.png`,
    alt: "AWS Community Day Brasil 2027",
    width: 1200,
    height: 630,
  };

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="theme-cd2027 flex min-h-screen flex-col">
      <SeoHead
        config={{
          title: "AWS Community Day Brasil 2027",
          description: "AWS Community Day Brasil 2027: as cinco regiões do Brasil, uma comunidade. Em breve.",
          canonicalUrl,
          og: { url: canonicalUrl, image: ogImage },
          twitter: { url: canonicalUrl, image: ogImage },
        }}
      />

      <header className="border-b border-border">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" aria-label="AWS Community Day Brasil — página principal">
            <CommunityDayLockup />
          </Link>
          <nav className="flex items-center gap-5 font-mono-brand text-sm">
            <Link to="/edicoes-anteriores/" className="text-muted-foreground transition-colors hover:text-primary">
              Edições anteriores
            </Link>
            <a
              href="https://www.instagram.com/awscommunitybrasil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              Instagram
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container py-12 sm:py-16">
          <div className="flex items-start justify-between gap-6 border-b border-border pb-8">
            <div>
              <p className="mb-3 font-mono-brand text-sm text-primary">&gt; builders, comunidade, cinco regiões</p>
              <h1 className="font-mono-brand text-3xl font-bold leading-tight sm:text-5xl">
                Community Day
                <br />
                Brasil 2027
              </h1>
              <p className="mt-4 max-w-xl text-muted-foreground">
                As cinco regiões, uma comunidade. Escolha uma região no mapa para acompanhar as novidades da sua edição.
              </p>
            </div>
            <PixelMosaic cols={5} rows={5} className="hidden h-24 w-24 shrink-0 sm:grid" />
          </div>

          <div className="border-b border-border py-10">
            <AsciiBrazilMap />
          </div>

          <div className="pt-8">
            <Link
              to="/edicoes-anteriores/"
              className="inline-block border border-border px-4 py-2 font-mono-brand text-sm transition-colors hover:border-primary hover:text-primary"
            >
              Edições anteriores (inclui 2026) →
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container space-y-4 text-center">
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://www.youtube.com/@awscommunitybrasil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="YouTube"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/awscommunitybrasil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="Instagram"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2027 AWS Community Day Brasil. Organizado pela comunidade, para a comunidade.
          </p>
          <a
            href="https://github.com/awscommunitydaybrasil/codigo-de-conduta"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Código de Conduta AWS Community Brasil
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
