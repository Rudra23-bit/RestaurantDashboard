import DashboardLayout from "@/components/DashboardLayout";
import KpiCard from "@/components/KpiCard";
import StatusBadge from "@/components/StatusBadge";
import { DollarSign, TrendingUp, TrendingDown, UtensilsCrossed, Users, ShoppingCart, AlertTriangle, Percent } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";

const revenueData = [
  { month: "Oct", revenue: 82000, cogs: 26000 },
  { month: "Nov", revenue: 91000, cogs: 29000 },
  { month: "Dec", revenue: 112000, cogs: 35000 },
  { month: "Jan", revenue: 88000, cogs: 28000 },
  { month: "Feb", revenue: 95000, cogs: 30000 },
  { month: "Mar", revenue: 98000, cogs: 31000 },
];

const foodCostData = [
  { week: "W1", pct: 32.1 },
  { week: "W2", pct: 30.8 },
  { week: "W3", pct: 33.4 },
  { week: "W4", pct: 29.9 },
  { week: "W5", pct: 31.2 },
  { week: "W6", pct: 28.7 },
  { week: "W7", pct: 30.1 },
  { week: "W8", pct: 29.3 },
];

const recentInvoices = [
  { id: "INV-1024", vendor: "Sysco Foods", amount: "$4,820", date: "Mar 14", status: "paid" as const },
  { id: "INV-1023", vendor: "US Foods", amount: "$3,190", date: "Mar 13", status: "pending" as const },
  { id: "INV-1022", vendor: "Restaurant Depot", amount: "$1,875", date: "Mar 12", status: "overdue" as const },
  { id: "INV-1021", vendor: "Local Farms Co-op", amount: "$2,340", date: "Mar 11", status: "paid" as const },
  { id: "INV-1020", vendor: "Premium Seafood Inc", amount: "$5,100", date: "Mar 10", status: "pending" as const },
];

const alerts = [
  { item: "Salmon Fillet", alert: "Stock below minimum — 4 lbs remaining", severity: "critical" as const },
  { item: "Olive Oil (EVOO)", alert: "Price increased 18% from last order", severity: "warning" as const },
  { item: "Heavy Cream", alert: "Expiring in 2 days — 6 quarts unused", severity: "warning" as const },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground font-display">Restaurant Dashboard</h1>
          <p className="text-sm text-muted-foreground">March 2026 · Downtown Location</p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="Food Cost %"
            value="29.3%"
            change="↓ 2.8%"
            changeType="positive"
            icon={Percent}
            subtitle="target: 30%"
          />
          <KpiCard
            title="Monthly Revenue"
            value="$98,400"
            change="↑ 3.6%"
            changeType="positive"
            icon={DollarSign}
            subtitle="vs last month"
          />
          <KpiCard
            title="Avg Check Size"
            value="$42.50"
            change="↑ $1.80"
            changeType="positive"
            icon={UtensilsCrossed}
            subtitle="per guest"
          />
          <KpiCard
            title="Labor Cost %"
            value="28.1%"
            change="↑ 1.2%"
            changeType="negative"
            icon={Users}
            subtitle="target: 27%"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Revenue vs COGS */}
          <div className="kpi-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Revenue vs Cost of Goods</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="cogs" fill="hsl(var(--warning))" radius={[4, 4, 0, 0]} name="COGS" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Food Cost Trend */}
          <div className="kpi-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Food Cost % Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={foodCostData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" domain={[25, 36]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(value: number) => `${value.toFixed(1)}%`} />
                <Line type="monotone" dataKey="pct" stroke="hsl(var(--success))" strokeWidth={2} dot={{ r: 3 }} name="Food Cost %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Recent Invoices */}
          <div className="kpi-card lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Recent Vendor Invoices</h3>
              <a href="/invoices" className="text-xs text-primary font-medium hover:underline">View all →</a>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Vendor</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="font-semibold text-primary">{inv.id}</td>
                    <td>{inv.vendor}</td>
                    <td className="font-mono">{inv.amount}</td>
                    <td>{inv.date}</td>
                    <td><StatusBadge status={inv.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Alerts */}
          <div className="kpi-card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Kitchen Alerts</h3>
              <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full font-medium">{alerts.length} active</span>
            </div>
            <div className="space-y-3">
              {alerts.map((alert, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <AlertTriangle className={`w-4 h-4 mt-0.5 shrink-0 ${alert.severity === "critical" ? "text-destructive" : "text-warning"}`} />
                  <div>
                    <p className="text-xs font-bold text-foreground">{alert.item}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{alert.alert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
