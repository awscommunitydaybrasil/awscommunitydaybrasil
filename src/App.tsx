import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./pages/Home.tsx";
import Edicoes2026 from "./pages/Edicoes2026.tsx";
import EdicoesAnteriores from "./pages/EdicoesAnteriores.tsx";
import { archivedRegionPath, REGIONS, regionPath } from "./config/site";
import EditionRegion from "./editions/2027/EditionRegion.tsx";
import CentroOeste from "./regions/centro-oeste/index.tsx";
import Nordeste from "./regions/nordeste/index.tsx";
import Norte from "./regions/norte/index.tsx";
import Sudeste from "./regions/sudeste/index.tsx";
import Sul from "./regions/sul/index.tsx";
import RegiaoModelo from "./regions/regiaomodelo/index.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.VITE_BASE_URL} future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/2026" element={<Edicoes2026 />} />
          <Route path="/2026/centro-oeste" element={<CentroOeste />} />
          <Route path="/2026/nordeste" element={<Nordeste />} />
          <Route path="/2026/norte" element={<Norte />} />
          <Route path="/2026/sudeste" element={<Sudeste />} />
          <Route path="/2026/sul" element={<Sul />} />
          {REGIONS.map((region) => (
            <Route key={region.slug} path={regionPath(region.slug).replace(/\/$/, "")} element={<EditionRegion slug={region.slug} />} />
          ))}
          <Route path="/edicoes-anteriores" element={<EdicoesAnteriores />} />
          {/* URLs antigas (compartilhadas em redes sociais) apontam para o arquivo 2026 */}
          {["centro-oeste", "nordeste", "norte", "sudeste", "sul"].map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<Navigate to={archivedRegionPath(2026, slug)} replace />} />
          ))}
          <Route path="/regiaomodelo" element={<RegiaoModelo />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
