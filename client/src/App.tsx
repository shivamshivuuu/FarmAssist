import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/Layout/Navbar";
import HomePage from "@/pages/HomePage";
import CropPage from "@/pages/CropPage";
import WeatherPage from "@/pages/WeatherPage";
import MarketPage from "@/pages/MarketPage";
import WaterPage from "@/pages/WaterPage";
import LearningPage from "@/pages/LearningPage";
import TraditionalPage from "@/pages/TraditionalPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/crop" component={CropPage} />
      <Route path="/weather" component={WeatherPage} />
      <Route path="/market" component={MarketPage} />
      <Route path="/water" component={WaterPage} />
      <Route path="/learning" component={LearningPage} />
      <Route path="/traditional" component={TraditionalPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <LanguageProvider>
            <div className="min-h-screen bg-background">
              <Navbar />
              <Router />
            </div>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
