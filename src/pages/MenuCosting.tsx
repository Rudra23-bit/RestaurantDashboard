import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Plus, Search, TrendingUp, TrendingDown } from "lucide-react";

const menuItems = [
  { name: "Grilled Salmon", category: "Entrée", price: "$28.00", foodCost: "$8.12", costPct: "29.0%", margin: "$19.88", trend: "down", popularity: "High" },
  { name: "Ribeye Steak 12oz", category: "Entrée", price: "$42.00", foodCost: "$16.80", costPct: "40.0%", margin: "$25.20", trend: "up", popularity: "High" },
  { name: "Caesar Salad", category: "Starter", price: "$14.00", foodCost: "$2.94", costPct: "21.0%", margin: "$11.06", trend: "down", popularity: "Medium" },
  { name: "Mushroom Risotto", category: "Entrée", price: "$22.00", foodCost: "$5.28", costPct: "24.0%", margin: "$16.72", trend: "down", popularity: "Medium" },
  { name: "Tiramisu", category: "Dessert", price: "$12.00", foodCost: "$3.00", costPct: "25.0%", margin: "$9.00", trend: "up", popularity: "High" },
  { name: "Lobster Bisque", category: "Starter", price: "$16.00", foodCost: "$5.92", costPct: "37.0%", margin: "$10.08", trend: "up", popularity: "Low" },
  { name: "Margherita Pizza", category: "Entrée", price: "$18.00", foodCost: "$3.96", costPct: "22.0%", margin: "$14.04", trend: "down", popularity: "High" },
];

export default function MenuCosting() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Menu & Costing</h1>
            <p className="text-sm text-muted-foreground">{menuItems.length} active items · Avg food cost 28.3%</p>
          </div>
          <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Item</Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search menu items..." className="pl-9 pr-4 py-1.5 text-sm bg-card rounded-lg border w-full focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>

        <div className="kpi-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Food Cost</th>
                <th>Cost %</th>
                <th>Margin</th>
                <th>Cost Trend</th>
                <th>Popularity</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item) => (
                <tr key={item.name}>
                  <td className="font-semibold text-foreground">{item.name}</td>
                  <td>{item.category}</td>
                  <td className="font-mono">{item.price}</td>
                  <td className="font-mono">{item.foodCost}</td>
                  <td className={`font-mono font-semibold ${parseFloat(item.costPct) > 33 ? "text-destructive" : "text-success"}`}>{item.costPct}</td>
                  <td className="font-mono text-success font-semibold">{item.margin}</td>
                  <td>
                    {item.trend === "up" ? (
                      <span className="flex items-center gap-1 text-destructive text-xs"><TrendingUp className="w-3 h-3" /> Rising</span>
                    ) : (
                      <span className="flex items-center gap-1 text-success text-xs"><TrendingDown className="w-3 h-3" /> Falling</span>
                    )}
                  </td>
                  <td>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      item.popularity === "High" ? "bg-primary/10 text-primary" :
                      item.popularity === "Medium" ? "bg-warning/10 text-warning" :
                      "bg-muted text-muted-foreground"
                    }`}>{item.popularity}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
