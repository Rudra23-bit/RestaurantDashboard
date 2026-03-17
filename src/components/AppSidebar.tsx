import { cn } from "@/lib/utils";
import {
  LayoutDashboard, UtensilsCrossed, FileText, Users, ShoppingCart,
  DollarSign, BarChart3, Settings, Bot,
  ChevronLeft, Receipt, Package, ClipboardList
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const navGroups = [
  {
    label: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", to: "/" },
      { icon: BarChart3, label: "Reports", to: "/reports" },
    ],
  },
  {
    label: "Restaurant Ops",
    items: [
      { icon: UtensilsCrossed, label: "Menu & Costing", to: "/menu" },
      { icon: Package, label: "Inventory", to: "/inventory" },
      { icon: Users, label: "Staff & Payroll", to: "/staff" },
    ],
  },
  {
    label: "Financials",
    items: [
      { icon: FileText, label: "Invoices", to: "/invoices" },
      { icon: Receipt, label: "Receipt Scanning", to: "/receipts" },
      { icon: ShoppingCart, label: "Expenses", to: "/expenses" },
      { icon: DollarSign, label: "Payments", to: "/payments" },
    ],
  },
  {
    label: "Vendors",
    items: [
      { icon: ClipboardList, label: "Suppliers", to: "/suppliers" },
    ],
  },
  {
    label: "AI Tools",
    items: [
      { icon: Bot, label: "AI Assistant", to: "/ai-assistant" },
    ],
  },
];

export default function AppSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const location = useLocation();

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border z-40 transition-all duration-200 flex flex-col",
      collapsed ? "w-16" : "w-56"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-sidebar-border shrink-0">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <UtensilsCrossed className="w-4 h-4 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <span className="font-bold text-sidebar-accent-foreground text-sm">HelloBooks</span>
            <span className="text-primary text-xs block -mt-0.5">Restaurant</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-[10px] uppercase tracking-widest text-sidebar-foreground/50 px-2 mb-1 font-semibold">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={onToggle}
        className="flex items-center justify-center h-10 border-t border-sidebar-border text-sidebar-foreground/60 hover:text-sidebar-accent-foreground transition-colors"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
      </button>

      {/* Settings */}
      <NavLink
        to="/settings"
        className="flex items-center gap-2.5 px-4 py-3 border-t border-sidebar-border text-sidebar-foreground/60 hover:text-sidebar-accent-foreground text-sm"
      >
        <Settings className="w-4 h-4 shrink-0" />
        {!collapsed && <span>Settings</span>}
      </NavLink>
    </aside>
  );
}
