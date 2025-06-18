import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "./components/Home";
import GarduriDuo from "./pages/garduri-duo";
import GarduriMX from "./pages/garduri-mx";
import GarduriCasetat from "./pages/garduri-casetat";
import GardMC75 from "./pages/gard-mc-75";
import GardMC105 from "./pages/gard-mc-105";
import GardMX15Duo from "./pages/gard-mx-15-duo";
import GardMX25Duo from "./pages/gard-mx-25-duo";
import GardMX60Duo from "./pages/gard-mx-60-duo";
import GardMX15 from "./pages/gard-mx-15";
import GardMX25 from "./pages/gard-mx-25";
import GardMX60 from "./pages/gard-mx-60";
import TiglaDaily from "./pages/tigla-daily";
import TiglaDailySmart from "./pages/tigla-daily-smart";
import TiglaNobel from "./pages/tigla-nobel";
import TiglaNobelSmart from "./pages/tigla-nobel-smart";
import TablaClickCanto from "./pages/tabla-click-canto";
import TablaClickCantoSmart from "./pages/tabla-click-canto-smart";

function Router() {
  return (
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
      <Route component={NotFound} />
    </Switch>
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
