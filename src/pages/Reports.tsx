import DashboardLayout from "@/components/DashboardLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const monthlyRevenue = [
  { month: "Oct", revenue: 82000, expenses: 58000 },
  { month: "Nov", revenue: 91000, expenses: 63000 },
  { month: "Dec", revenue: 112000, expenses: 72000 },
  { month: "Jan", revenue: 88000, expenses: 61000 },
  { month: "Feb", revenue: 95000, expenses: 65000 },
  { month: "Mar", revenue: 98000, expenses: 67000 },
];

const profitMargin = [
  { month: "Oct", margin: 29.3 },
  { month: "Nov", margin: 30.8 },
  { month: "Dec", margin: 35.7 },
  { month: "Jan", margin: 30.7 },
  { month: "Feb", margin: 31.6 },
  { month: "Mar", margin: 31.6 },
];

const costBreakdown = [
  { name: "Food & Bev", value: 31200, color: "hsl(var(--primary))" },
  { name: "Labor", value: 27600, color: "hsl(var(--chart-2))" },
  { name: "Rent", value: 8500, color: "hsl(var(--muted-foreground))" },
  { name: "Utilities", value: 4800, color: "hsl(var(--warning))" },
  { name: "Supplies", value: 3200, color: "hsl(var(--chart-5))" },
  { name: "Other", value: 2100, color: "hsl(var(--destructive))" },
];

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-sm text-muted-foreground">6-month overview · Oct 2025 – Mar 2026</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="kpi-card">
            <h3 className="text-sm font-semibold mb-4">Revenue vs Expenses</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4,4,0,0]} name="Revenue" />
                <Bar dataKey="expenses" fill="hsl(var(--destructive))" radius={[4,4,0,0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="kpi-card">
            <h3 className="text-sm font-semibold mb-4">Profit Margin %</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={profitMargin}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `${v}%`} domain={[25, 40]} />
                <Tooltip formatter={(value: number) => `${value}%`} />
                <Line type="monotone" dataKey="margin" stroke="hsl(var(--success))" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="kpi-card">
            <h3 className="text-sm font-semibold mb-4">Cost Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={costBreakdown} cx="50%" cy="50%" outerRadius={90} innerRadius={50} dataKey="value" paddingAngle={2}>
                  {costBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
              {costBreakdown.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="kpi-card">
            <h3 className="text-sm font-semibold mb-4">Key Metrics Summary</h3>
            <div className="space-y-3">
              {[
                { label: "Total Revenue (6mo)", value: "$566,000" },
                { label: "Total Expenses (6mo)", value: "$386,000" },
                { label: "Net Profit (6mo)", value: "$180,000" },
                { label: "Avg Profit Margin", value: "31.6%" },
                { label: "Avg Food Cost %", value: "29.3%" },
                { label: "Avg Labor Cost %", value: "28.1%" },
                { label: "Avg Check Size", value: "$42.50" },
                { label: "Table Turnover Rate", value: "2.8x/night" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className="text-sm font-mono font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
