import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Competitions from "./pages/Competitions";
import Hackathons from "./pages/Hackathons";
import Sessions from "./pages/Sessions";
import Resources from "./pages/Resources";
import ResearchLab from "./pages/ResearchLab";
import StormCost from "./pages/StormCost";
import StormCostCertificate from "./pages/StormCostCertificate";
import Obscura from "./pages/Obscura";
import ObscuraCertificate from "./pages/ObscuraCertificate";
import RouteScroll from "./components/RouteScroll";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RouteScroll />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/competitions" element={<Competitions />} />
          <Route path="/competitions/storm-cost" element={<StormCost />} />
          <Route
            path="/competitions/storm-cost/certificates/:participantId"
            element={<StormCostCertificate />}
          />
          <Route path="/competitions/obscura" element={<Obscura />} />
          <Route path="/competitions/obscura/certificates/:participantId" element={<ObscuraCertificate />} />
          <Route path="/hackathons" element={<Hackathons />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/research-lab" element={<ResearchLab />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
