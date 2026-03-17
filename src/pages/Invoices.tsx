import DashboardLayout from "@/components/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Download } from "lucide-react";

const invoices = [
  { id: "INV-1024", vendor: "Sysco Foods", category: "Dry Goods", items: 24, total: "$4,820", date: "Mar 14, 2026", due: "Apr 13, 2026", status: "paid" as const },
  { id: "INV-1023", vendor: "US Foods", category: "Produce", items: 18, total: "$3,190", date: "Mar 13, 2026", due: "Apr 12, 2026", status: "pending" as const },
  { id: "INV-1022", vendor: "Restaurant Depot", category: "Supplies", items: 32, total: "$1,875", date: "Mar 12, 2026", due: "Mar 11, 2026", status: "overdue" as const },
  { id: "INV-1021", vendor: "Local Farms Co-op", category: "Produce", items: 12, total: "$2,340", date: "Mar 11, 2026", due: "Apr 10, 2026", status: "paid" as const },
  { id: "INV-1020", vendor: "Premium Seafood Inc", category: "Seafood", items: 8, total: "$5,100", date: "Mar 10, 2026", due: "Apr 09, 2026", status: "pending" as const },
  { id: "INV-1019", vendor: "Wine & Spirits Direct", category: "Beverages", items: 15, total: "$3,620", date: "Mar 09, 2026", due: "Mar 08, 2026", status: "overdue" as const },
  { id: "INV-1018", vendor: "Dairy Fresh Co", category: "Dairy", items: 10, total: "$1,450", date: "Mar 08, 2026", due: "Apr 07, 2026", status: "paid" as const },
];

export default function Invoices() {
  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Vendor Invoices</h1>
            <p className="text-sm text-muted-foreground">{invoices.length} invoices · $22,395 total outstanding</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export</Button>
            <Button size="sm"><Plus className="w-4 h-4 mr-1" /> New Invoice</Button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Search by invoice #, vendor..." className="pl-9 pr-4 py-1.5 text-sm bg-card rounded-lg border w-full focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-1" /> Filter</Button>
        </div>

        <div className="kpi-card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Vendor</th>
                <th>Category</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th>Due</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="font-semibold text-primary">{inv.id}</td>
                  <td>{inv.vendor}</td>
                  <td>{inv.category}</td>
                  <td className="font-mono">{inv.items}</td>
                  <td className="font-mono font-semibold">{inv.total}</td>
                  <td>{inv.date}</td>
                  <td>{inv.due}</td>
                  <td><StatusBadge status={inv.status} /></td>
                  <td>
                    <div className="flex gap-1">
                      {inv.status === "pending" && <Button size="sm" variant="default" className="h-7 text-xs">Approve</Button>}
                      {inv.status === "overdue" && <Button size="sm" variant="destructive" className="h-7 text-xs">Follow Up</Button>}
                      {inv.status === "paid" && <Button size="sm" variant="outline" className="h-7 text-xs">View</Button>}
                    </div>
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
