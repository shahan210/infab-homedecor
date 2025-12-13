import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import CurtainsBlinds from "./pages/CurtainsBlinds";
import Sofas from "./pages/Sofas";
import Mattress from "./pages/Mattress";
import Accessories from "./pages/Accessories";
import Comforter from "./pages/Comforter";
import Bedcovers from "./pages/Bedcovers";
import Decors from "./pages/Decors";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/curtains-blinds" element={<CurtainsBlinds />} />
          <Route path="/curtains-blinds/:id" element={<ProductDetail />} />
          <Route path="/sofas" element={<Sofas />} />
          <Route path="/sofas/:id" element={<ProductDetail />} />
          <Route path="/mattress" element={<Mattress />} />
          <Route path="/mattress/:id" element={<ProductDetail />} />
          <Route path="/accessories" element={<Navigate to="/accessories/comforter" replace />} />
          <Route path="/accessories/comforter" element={<Comforter />} />
          <Route path="/accessories/bedcovers" element={<Bedcovers />} />
          <Route path="/accessories/decors" element={<Decors />} />
          <Route path="/accessories/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;