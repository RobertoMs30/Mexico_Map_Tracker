import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import MapPage from "@/pages/MapPage";
import MuxDetailsPage from "@/pages/MuxDetailsPage";
import LeonMuxPage from "@/pages/LeonMuxPage";
import JuarezMuxPage from "@/pages/JuarezMuxPage";
import TorreonMuxPage from "@/pages/TorreonMuxPage";
import GuadalajaraMuxPage from "@/pages/GuadalajaraMuxPage";
import TampicoMuxPage from "@/pages/TampicoMuxPage";
import VictoriaMuxPage from "@/pages/VictoriaMuxPage";
import NuevoLaredoMuxPage from "@/pages/NuevoLaredoMuxPage";
import SaltilloMuxPage from "@/pages/SaltilloMuxPage";
import MonterreyMuxPage from "@/pages/MonterreyMuxPage";
import DurangoMuxPage from "@/pages/DurangoMuxPage";
import PueblaMuxPage from "@/pages/PueblaMuxPage";
import ReynosaMatMuxPage from "@/pages/ReynosaMatMuxPage";
import MatamorosMuxPage from "@/pages/MatamorosMuxPage";
import CiudadMexicoMuxPage from "@/pages/CiudadMexicoMuxPage";
import LinaresMuxPage from "@/pages/LinaresMuxPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={MapPage} />
      <Route path="/mux-details" component={MuxDetailsPage} />
      <Route path="/leon-mux" component={LeonMuxPage} />
      <Route path="/juarez-mux" component={JuarezMuxPage} />
      <Route path="/torreon-mux" component={TorreonMuxPage} />
      <Route path="/guadalajara-mux" component={GuadalajaraMuxPage} />
      <Route path="/tampico-mux" component={TampicoMuxPage} />
      <Route path="/victoria-mux" component={VictoriaMuxPage} />
      <Route path="/nuevo-laredo-mux" component={NuevoLaredoMuxPage} />
      <Route path="/saltillo-mux" component={SaltilloMuxPage} />
      <Route path="/monterrey-mux" component={MonterreyMuxPage} />
      <Route path="/durango-mux" component={DurangoMuxPage} />
      <Route path="/puebla-mux" component={PueblaMuxPage} />
      <Route path="/reynosa-mux" component={ReynosaMatMuxPage} />
      <Route path="/matamoros-mux" component={MatamorosMuxPage} />
      <Route path="/ciudad-mexico-mux" component={CiudadMexicoMuxPage} />
      <Route path="/linares-mux" component={LinaresMuxPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
