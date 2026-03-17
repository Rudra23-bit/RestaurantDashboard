import DashboardLayout from "@/components/DashboardLayout";
import KpiCard from "@/components/KpiCard";
import { ShoppingCart, UtensilsCrossed, Lightbulb, Wrench } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const expenseBreakdown = [
  { name: "Food & Bev", value: 31200, color: "hsl(var(--primary))" },
  { name: "Labor", value: 27600, color: "hsl(var(--chart-2))" },
  { name: "Utilities", value: 4800, color: "hsl(var(--warning))" },
  { name: "Supplies", value: 3200, color: "hsl(var(--chart-5))" },
  { name: "Rent", value: 8500, color: "hsl(var(--muted-foreground))" },
  { name: "Equipment", value: 2100, color: "hsl(var(--destructive))" },
];

const recentExpenses = [
  { vendor: "Sysco Foods", category: "Food & Bev", amount: "$2,845", date: "Mar 15", auto: true },
  { vendor: "City Water & Power", category: "Utilities", amount: "$1,240", date: "Mar 14", auto: true },
  { vendor: "Restaurant Depot", category: "Supplies", amount: "$486", date: "Mar 14", auto: true },
  { vendor: "Hobart Service", category: "Equipment", amount: "$350", date: "Mar 13", auto: false },
  { vendor: "US Foods", category: "Food & Bev", amount: "$1,920", date: "Mar 12", auto: true },
  { vendor: "Ecolab", category: "Supplies", amount: "$215", date: "Mar 12", auto: true },
];

export default function Expenses() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Expenses</h1>
          <p className="text-sm text-muted-foreground">March 2026 · AI auto-categorized</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Food & Beverage" value="$31,200" change="↓ 3.1%" changeType="positive" icon={UtensilsCrossed} />
          <KpiCard title="Labor" value="$27,600" change="↑ 2.1%" changeType="negative" icon={ShoppingCart} />
          <KpiCard title="Utilities" value="$4,800" change="↓ 8%" changeType="positive" icon={Lightbulb} />
          <KpiCard title="Total Expenses" value="$77,400" change="↓ 1.8%" changeType="positive" icon={Wrench} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="kpi-card">
            <h3 className="text-sm font-semibold text-foreground mb-3">Expense Breakdown</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={expenseBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={2}>
                  {expenseBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {expenseBreakdown.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="kpi-card lg:col-span-2">
            <h3 className="text-sm font-semibold text-foreground mb-3">Recent Expenses</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>AI</th>
                </tr>
              </thead>
              <tbody>
                {recentExpenses.map((exp, i) => (
                  <tr key={i}>
                    <td>{exp.vendor}</td>
                    <td>{exp.category}</td>
                    <td className="font-mono font-semibold">{exp.amount}</td>
                    <td>{exp.date}</td>
                    <td>
                      {exp.auto && <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">Auto</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
