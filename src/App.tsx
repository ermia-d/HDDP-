import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Home from "@/pages/Home";
import Resources from "@/pages/Resources";
import Datasets from "@/pages/Datasets";
import Kits from "@/pages/Kits";
import KitDetail from "@/pages/KitDetail";
import TeamPage from "@/pages/TeamPage";
import { CaseStudies } from "@/pages/CaseStudies";
import { Tutorials } from "@/pages/Tutorials";
import { Community } from "@/pages/Community";
import Methodologies from "@/pages/Methodologies";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";
import { AdminLogin } from "@/pages/admin/AdminLogin";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { AdminCaseStudies } from "@/pages/admin/AdminCaseStudies";
import { AdminTutorials } from "@/pages/admin/AdminTutorials";
import { AdminTeam } from "@/pages/admin/AdminTeam";
import { AdminCommunity } from "@/pages/admin/AdminCommunity";
import { AdminDatasets } from "@/pages/admin/AdminDatasets";

const queryClient = new QueryClient();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/resources/*?" component={Resources} />
      <Route path="/datasets" component={Datasets} />
      <Route path="/kits/:id" component={KitDetail} />
      <Route path="/kits" component={Kits} />
      <Route path="/team" component={TeamPage} />
      <Route path="/case-studies" component={CaseStudies} />
      <Route path="/tutorials" component={Tutorials} />
      <Route path="/community" component={Community} />
      <Route path="/methodologies" component={Methodologies} />
      <Route path="/about" component={About} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/case-studies" component={AdminCaseStudies} />
      <Route path="/admin/tutorials" component={AdminTutorials} />
      <Route path="/admin/team" component={AdminTeam} />
      <Route path="/admin/community" component={AdminCommunity} />
      <Route path="/admin/datasets" component={AdminDatasets} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ThemeProvider defaultTheme="light" storageKey="hddp-theme">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <AppRoutes />
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </WouterRouter>
  );
}

export default App;
