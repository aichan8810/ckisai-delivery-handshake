import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  RiskStatus,
  ShipmentStatus,
  statusIcons,
  statusLabels,
} from "@/lib/shipments/mock-data"

const statusClassName: Record<ShipmentStatus, string> = {
  draft: "border-black/10 bg-black/5 text-black/70",
  ready: "border-[#00754a]/20 bg-[#d4e9e2] text-[#006241]",
  notified: "border-[#cba258]/30 bg-[#faf6ee] text-[#7b5a16]",
  responded: "border-[#00754a]/20 bg-[#d4e9e2] text-[#006241]",
  needs_action: "border-[#c82014]/20 bg-[#c82014]/10 text-[#9b160e]",
  completed: "border-[#1e3932]/20 bg-[#1e3932] text-white",
  cancelled: "border-black/10 bg-black/10 text-black/60",
}

const riskLabel: Record<RiskStatus, string> = {
  low: "低",
  medium: "中",
  high: "高",
}

const riskClassName: Record<RiskStatus, string> = {
  low: "border-[#00754a]/20 bg-[#d4e9e2] text-[#006241]",
  medium: "border-[#cba258]/30 bg-[#faf6ee] text-[#7b5a16]",
  high: "border-[#c82014]/20 bg-[#c82014]/10 text-[#9b160e]",
}

export function ShipmentStatusBadge({ status }: { status: ShipmentStatus }) {
  const Icon = statusIcons[status]

  return (
    <Badge
      variant="outline"
      className={cn("gap-1 rounded-full px-2.5 py-1", statusClassName[status])}
    >
      <Icon className="size-3.5" />
      {statusLabels[status]}
    </Badge>
  )
}

export function RiskBadge({ risk }: { risk: RiskStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("rounded-full px-2.5 py-1", riskClassName[risk])}
    >
      リスク {riskLabel[risk]}
    </Badge>
  )
}
