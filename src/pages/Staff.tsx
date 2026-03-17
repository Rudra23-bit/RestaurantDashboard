import DashboardLayout from "@/components/DashboardLayout";
import KpiCard from "@/components/KpiCard";
import { Button } from "@/components/ui/button";
import { Plus, Search, Users, Clock, DollarSign, Calendar } from "lucide-react";

const staff = [
  { name: "Maria Santos", role: "Head Chef", hours: "44h", rate: "$28/hr", weekly: "$1,232", status: "On Shift", since: "2022" },
  { name: "James Chen", role: "Sous Chef", hours: "40h", rate: "$22/hr", weekly: "$880", status: "On Shift", since: "2023" },
  { name: "Aisha Patel", role: "Line Cook", hours: "38h", rate: "$18/hr", weekly: "$684", status: "Off Today", since: "2024" },
  { name: "Tom Rivera", role: "Server", hours: "32h", rate: "$15/hr + tips", weekly: "$480 + tips", status: "On Shift", since: "2024" },
  { name: "Emily Watson", role: "Bartender", hours: "36h", rate: "$16/hr + tips", weekly: "$576 + tips", status: "On Shift", since: "2023" },
  { name: "David Kim", role: "Dishwasher", hours: "40h", rate: "$15/hr", weekly: "$600", status: "Off Today", since: "2025" },
  { name: "Sofia Lopez", role: "Host", hours: "28h", rate: "$14/hr", weekly: "$392", status: "On Shift", since: "2025" },
];

export default function Staff() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Staff & Payroll</h1>
            <p className="text-sm text-muted-foreground">{staff.length} team members · 5 on shift today</p>
          </div>
          <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Staff</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Weekly Payroll" value="$4,844" change="↑ 2.1%" changeType="negative" icon={DollarSign} subtitle="+ tips" />
          <KpiCard title="Avg Hours/Staff" value="36.9h" icon={Clock} subtitle="this week" />
          <KpiCard title="Labor Cost %" value="28.1%" change="↑ 1.2%" changeType="negative" icon={Users} subtitle="target: 27%" />
          <KpiCard title="Overtime Hours" value="4h" change="↓ 6h" changeType="positive" icon={Calendar} subtitle="vs last week" />
        </div>

        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search staff..." className="pl-9 pr-4 py-1.5 text-sm bg-card rounded-lg border w-full focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>

        <div className="kpi-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Hours/Week</th>
                <th>Rate</th>
                <th>Weekly Pay</th>
                <th>Status</th>
                <th>Since</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.name}>
                  <td className="font-semibold text-foreground">{s.name}</td>
                  <td>{s.role}</td>
                  <td className="font-mono">{s.hours}</td>
                  <td className="font-mono">{s.rate}</td>
                  <td className="font-mono font-semibold">{s.weekly}</td>
                  <td>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      s.status === "On Shift" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                    }`}>{s.status}</span>
                  </td>
                  <td className="text-muted-foreground">{s.since}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
