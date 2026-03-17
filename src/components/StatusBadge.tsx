import { cn } from "@/lib/utils";

type Status = "paid" | "pending" | "overdue" | "active" | "low-stock" | "in-stock" | "out-of-stock";

const statusStyles: Record<Status, string> = {
  paid: "status-paid",
  pending: "status-pending",
  overdue: "status-overdue",
  active: "status-paid",
  "low-stock": "status-pending",
  "in-stock": "status-paid",
  "out-of-stock": "status-overdue",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider",
      statusStyles[status]
    )}>
      {status}
    </span>
  );
}
