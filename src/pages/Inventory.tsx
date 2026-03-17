import { useState, useMemo } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import KpiCard from "@/components/KpiCard";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Search, 
  Package, 
  AlertTriangle, 
  ShoppingCart, 
  DollarSign,
  X
} from "lucide-react";

const inventoryData = [
  { item: "Salmon Fillet", category: "Seafood", onHand: "4 lbs", parLevel: "20 lbs", unit: "$14.50/lb", value: "$58.00", status: "low-stock" as const, supplier: "Premium Seafood" },
  { item: "Chicken Breast", category: "Poultry", onHand: "45 lbs", parLevel: "30 lbs", unit: "$4.20/lb", value: "$189.00", status: "in-stock" as const, supplier: "Sysco Foods" },
  { item: "EVOO", category: "Pantry", onHand: "3 gal", parLevel: "5 gal", unit: "$28.00/gal", value: "$84.00", status: "low-stock" as const, supplier: "Restaurant Depot" },
  { item: "Heavy Cream", category: "Dairy", onHand: "6 qt", parLevel: "12 qt", unit: "$5.50/qt", value: "$33.00", status: "low-stock" as const, supplier: "Dairy Fresh" },
  { item: "AP Flour", category: "Pantry", onHand: "50 lbs", parLevel: "25 lbs", unit: "$0.65/lb", value: "$32.50", status: "in-stock" as const, supplier: "Sysco Foods" },
  { item: "Arborio Rice", category: "Pantry", onHand: "18 lbs", parLevel: "15 lbs", unit: "$2.80/lb", value: "$50.40", status: "in-stock" as const, supplier: "US Foods" },
  { item: "Lobster Tail", category: "Seafood", onHand: "0 lbs", parLevel: "10 lbs", unit: "$32.00/lb", value: "$0.00", status: "out-of-stock" as const, supplier: "Premium Seafood" },
];

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");

  // Aggressive Global Search: Checks every field in the object
  const filteredInventory = useMemo(() => {
    return inventoryData.filter((item) => {
      const searchString = Object.values(item).join(" ").toLowerCase();
      return searchString.includes(searchTerm.toLowerCase());
    });
  }, [searchTerm]);

  const lowStockCount = inventoryData.filter(
    (i) => i.status === "low-stock" || i.status === "out-of-stock"
  ).length;

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Inventory</h1>
            <p className="text-sm text-muted-foreground">
              {inventoryData.length} tracked items · {lowStockCount} need reorder
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><ShoppingCart className="w-4 h-4 mr-1" /> Auto-Order</Button>
            <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Item</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Total Items" value="142" icon={Package} subtitle="tracked" />
          <KpiCard title="Low Stock" value={`${lowStockCount}`} change="Needs attention" changeType="negative" icon={AlertTriangle} />
          <KpiCard title="Inventory Value" value="$12,840" change="↓ 3.2%" changeType="positive" icon={DollarSign} />
          <KpiCard title="Waste This Week" value="$342" change="↓ 18%" changeType="positive" icon={ShoppingCart} />
        </div>

        {/* Search Bar */}
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search everything..." 
            className="pl-9 pr-10 py-1.5 text-sm bg-card rounded-lg border w-full focus:outline-none focus:ring-2 focus:ring-primary/30"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="kpi-card overflow-x-auto border rounded-lg">
          <table className="data-table w-full">
            <thead>
              <tr className="bg-muted/50 text-left">
                <th className="p-3">Item</th>
                <th className="p-3">Category</th>
                <th className="p-3">On Hand</th>
                <th className="p-3">Unit Cost</th>
                <th className="p-3">Supplier</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((item) => (
                <tr key={item.item} className="border-t border-border">
                  <td className="p-3 font-semibold">{item.item}</td>
                  <td className="p-3">{item.category}</td>
                  <td className="p-3">{item.onHand}</td>
                  <td className="p-3">{item.unit}</td>
                  <td className="p-3">{item.supplier}</td>
                  <td className="p-3"><StatusBadge status={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredInventory.length === 0 && (
            <div className="p-10 text-center text-muted-foreground">
              No results found for "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
