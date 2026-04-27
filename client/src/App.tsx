import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy, useEffect } from "react";
import NotFound from "@/pages/not-found";

// Lazy load components for faster initial load
const Home = lazy(() => import("./components/Home"));
const GarduriDuo = lazy(() => import("./pages/garduri-duo"));
const GarduriMX = lazy(() => import("./pages/garduri-mx"));
const GarduriCasetat = lazy(() => import("./pages/garduri-casetat"));
const GardMC75 = lazy(() => import("./pages/gard-mc-75"));
const GardMC105 = lazy(() => import("./pages/gard-mc-105"));
const GardMX15Duo = lazy(() => import("./pages/gard-mx-15-duo"));
const GardMX25Duo = lazy(() => import("./pages/gard-mx-25-duo"));
const GardMX60Duo = lazy(() => import("./pages/gard-mx-60-duo"));
const GardMX15 = lazy(() => import("./pages/gard-mx-15"));
const GardMX25 = lazy(() => import("./pages/gard-mx-25"));
const GardMX60 = lazy(() => import("./pages/gard-mx-60"));
const TiglaDaily = lazy(() => import("./pages/tigla-daily"));
const TiglaDailySmart = lazy(() => import("./pages/tigla-daily-smart"));
const TiglaNobel = lazy(() => import("./pages/tigla-nobel"));
const TiglaNobelSmart = lazy(() => import("./pages/tigla-nobel-smart"));
const TablaClickCanto = lazy(() => import("./pages/tabla-click-canto"));
const TablaClickCantoSmart = lazy(() => import("./pages/tabla-click-canto-smart"));
const DeCeMetallicGroup = lazy(() => import("./pages/de-ce-metallic-group"));
const ServiciiSiProduse = lazy(() => import("./pages/servicii-si-produse"));
const CeTipDeGardSaAleg = lazy(() => import("./pages/ce-tip-de-gard-sa-aleg"));
const GardMetalicVsLemn = lazy(() => import("./pages/gard-metalic-vs-lemn"));
const CatCostaGardMetalic2026 = lazy(
  () => import("./pages/cat-costa-gard-metalic-2026")
);
const GreseliMontajGardMetalic = lazy(
  () => import("./pages/greseli-montaj-gard-metalic")
);
const Blog = lazy(() => import("./pages/blog"));
const Portofoliu = lazy(() => import("./pages/portofoliu"));

// Loading component for better UX
const LoadingFallback = () => (
  <div className="min-h-screen bg-mg-black flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-mg-yellow border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-mg-yellow text-lg">Se încarcă...</p>
    </div>
  </div>
);

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/garduri-duo" component={GarduriDuo} />
        <Route path="/garduri-mx" component={GarduriMX} />
        <Route path="/garduri-casetat" component={GarduriCasetat} />
        <Route path="/gard-mc-75" component={GardMC75} />
        <Route path="/gard-mc-105" component={GardMC105} />
        <Route path="/gard-mx-15-duo" component={GardMX15Duo} />
        <Route path="/gard-mx-25-duo" component={GardMX25Duo} />
        <Route path="/gard-mx-60-duo" component={GardMX60Duo} />
        <Route path="/gard-mx-15" component={GardMX15} />
        <Route path="/gard-mx-25" component={GardMX25} />
        <Route path="/gard-mx-60" component={GardMX60} />
        <Route path="/tigla-briliant" component={TiglaDaily} />
        <Route path="/tigla-daily-smart" component={TiglaDailySmart} />
        <Route path="/tigla-nobel" component={TiglaNobel} />
        <Route path="/tigla-nobel-smart" component={TiglaNobelSmart} />
        <Route path="/tabla-click-canto" component={TablaClickCanto} />
        <Route path="/tabla-click-canto-smart" component={TablaClickCantoSmart} />
        <Route path="/de-ce-metallic-group/" component={DeCeMetallicGroup} />
        <Route path="/servicii-si-produse/" component={ServiciiSiProduse} />
        <Route path="/ce-tip-de-gard-sa-aleg/" component={CeTipDeGardSaAleg} />
        <Route path="/gard-metalic-vs-lemn/" component={GardMetalicVsLemn} />
        <Route
          path="/cat-costa-gard-metalic-2026/"
          component={CatCostaGardMetalic2026}
        />
        <Route
          path="/greseli-montaj-gard-metalic/"
          component={GreseliMontajGardMetalic}
        />
        <Route path="/blog/" component={Blog} />
        <Route path="/portofoliu" component={Portofoliu} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
