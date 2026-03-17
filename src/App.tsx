import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Invoices from "./pages/Invoices.tsx";
import ReceiptScanning from "./pages/BOLProcessing.tsx";
import MenuCosting from "./pages/MenuCosting.tsx";
import Inventory from "./pages/Inventory.tsx";
import Staff from "./pages/Staff.tsx";
import Expenses from "./pages/Expenses.tsx";
import Reports from "./pages/Reports.tsx";
import AIAssistant from "./pages/AIAssistant.tsx";
import Presentation from "./pages/Presentation.tsx";
import NotFound from "./pages/NotFound.tsx";

// Placeholder imports until you create the specific files
// import Suppliers from "./pages/Suppliers.tsx";
// import Payments from "./pages/Payments.tsx";
// import Settings from "./pages/Settings.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/receipts" element={<ReceiptScanning />} />
          <Route path="/menu" element={<MenuCosting />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/payments" element={<Expenses />} /> 
          <Route path="/suppliers" element={<Inventory />} /> 
          
          {/* Added the missing settings route here */}
          <Route path="/settings" element={<Index />} /> 
          
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;