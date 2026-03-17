import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { ChevronLeft, ChevronRight, UtensilsCrossed, BarChart3, Bot, FileText, Sparkles, Layers, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    title: "Understanding the HelloBooks MVP",
    content: [
      "HelloBooks.ai is an AI-powered accounting platform for small businesses",
      "Core features: Invoice creation, expense tracking, financial reports, AI categorization",
      "Clean, generic UI designed to serve multiple industries",
      "Key strength: AI-driven automation reduces manual bookkeeping",
      "Opportunity: Industry-specific customization can dramatically improve UX",
    ],
    icon: Layers,
    bg: "from-secondary to-secondary/80",
  },
  {
    title: "Why the Restaurant Industry?",
    content: [
      "Restaurants operate on razor-thin margins (3-9%) — every dollar matters",
      "Unique pain points: Food cost tracking, inventory waste, recipe costing, tip management",
      "Owners need real-time visibility into food cost %, labor %, and daily revenue",
      "Complex vendor relationships with perishable goods requiring frequent ordering",
      "AI can automate receipt scanning, predict inventory needs, and optimize menu pricing",
    ],
    icon: UtensilsCrossed,
    bg: "from-primary to-primary/80",
  },
  {
    title: "Proposed Design: Kitchen-First Dashboard",
    content: [
      "Restaurant-centric sidebar: Navigation grouped by Ops, Financials, AI Tools",
      "Key KPIs: Food Cost %, Labor Cost %, Average Check Size, Table Turnover",
      "Menu Costing page: Real-time ingredient costs, margin analysis, popularity tracking",
      "Inventory management: Par levels, auto-reorder alerts, waste tracking",
      "Warm color palette: Terracotta (#D2691E), Cream backgrounds, DM Sans typography",
    ],
    icon: BarChart3,
    bg: "from-secondary to-secondary/80",
  },
  {
    title: "AI & Automation Features",
    content: [
      "Receipt Scanning: Drop a photo → AI extracts vendor, items, totals, tax",
      "Smart Categorization: 'Sysco Foods' → Auto-tagged as Food & Beverage",
      "Menu Price Optimizer: Analyzes ingredient costs to suggest pricing changes",
      "AI Kitchen Assistant: Chatbot for food cost queries, reorder suggestions",
      "Predictive Inventory: Forecasts ingredient needs based on booking & sales data",
    ],
    icon: Bot,
    bg: "from-primary to-primary/80",
  },
  {
    title: "Key Differentiators vs Base MVP",
    content: [
      "Industry vocabulary: 'Food Cost %' not 'COGS', 'Suppliers' not 'Vendors'",
      "Recipe-level costing: Every dish tied to ingredient costs and margin analysis",
      "Par-level inventory: Automated reorder alerts when stock hits minimums",
      "Staff & payroll integration: Labor cost as % of revenue, overtime tracking",
      "Waste tracking: Monitor spoilage and expiration to reduce food waste",
    ],
    icon: Sparkles,
    bg: "from-secondary to-secondary/80",
  },
  {
    title: "Implementation & Architecture",
    content: [
      "Built with React, TypeScript, Tailwind CSS, and Recharts",
      "Component-based design system with warm semantic color tokens",
      "DM Sans + DM Serif Display typography for approachable yet professional feel",
      "Responsive layout with collapsible sidebar for tablet use in kitchen",
      "Pages: Dashboard, Menu Costing, Inventory, Staff, Invoices, Expenses, AI Assistant",
    ],
    icon: FileText,
    bg: "from-primary to-primary/80",
  },
  {
    title: "Summary & Next Steps",
    content: [
      "Transformed generic accounting MVP into a restaurant operations hub",
      "5 AI features tailored to kitchen and food service workflows",
      "Warm, approachable UI designed for restaurant owners and managers",
      "Next: Backend integration for real data persistence",
      "Future: POS integration, reservation-based forecasting, multi-location support",
    ],
    icon: ArrowRight,
    bg: "from-secondary to-secondary/80",
  },
];

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slides[currentSlide];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Assignment Presentation</h1>
          <span className="text-sm text-muted-foreground font-mono">{currentSlide + 1} / {slides.length}</span>
        </div>

        <div className="kpi-card min-h-[480px] flex flex-col relative overflow-hidden">
          <div className={cn("flex items-center gap-3 p-6 -m-5 mb-4 bg-gradient-to-r text-secondary-foreground", slide.bg)}>
            <slide.icon className="w-8 h-8 shrink-0" />
            <h2 className="text-2xl font-bold font-display">{slide.title}</h2>
          </div>

          <div className="flex-1 px-2 py-4">
            <ul className="space-y-4">
              {slide.content.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-base leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <button
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              disabled={currentSlide === 0}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i === currentSlide ? "bg-primary" : "bg-border hover:bg-muted-foreground"
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
