import { useEffect } from "react";
import { Link } from "react-router-dom";
import PastEditionsSection from "@/components/PastEditionsSection";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import logo from "@/assets/logo-brasil-generico.png";
import { SITE_URL } from "@/config/site";

const EdicoesAnteriores = () => {
  const canonicalUrl = `${SITE_URL}/edicoes-anteriores/`;
  const ogImage = {
    url: `${SITE_URL}/og/home.png`,
    alt: "AWS Community Day Brasil",
    width: 1200,
    height: 630,
  };

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        config={{
          title: "Edições anteriores — AWS Community Day Brasil",
          description: "Confira como foram as edições anteriores do AWS Community Day Brasil, de 2020 a 2026.",
          canonicalUrl,
          og: { url: canonicalUrl, image: ogImage },
          twitter: { url: canonicalUrl, image: ogImage },
        }}
      />
      <header className="border-b border-border bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/"><img src={logo} alt="AWS Community Day Brasil" className="h-10" /></Link>
          <Link to="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            ← Página principal
          </Link>
        </div>
      </header>
      <main>
        <PastEditionsSection />
      </main>
      <Footer />
    </div>
  );
};

export default EdicoesAnteriores;
