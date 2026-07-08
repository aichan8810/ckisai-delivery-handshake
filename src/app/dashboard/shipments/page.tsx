import Link from "next/link"
import {
  Download,
  FileUp,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { RiskBadge, ShipmentStatusBadge } from "@/components/dashboard/status-badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getDashboardStats, shipments } from "@/lib/shipments/mock-data"
import { cn } from "@/lib/utils"

const statLabels = [
  { key: "total", label: "配送予定" },
  { key: "needsAction", label: "要対応" },
  { key: "unanswered", label: "未回答" },
  { key: "responded", label: "回答済み" },
] as const

export default function ShipmentsPage() {
  const stats = getDashboardStats()

  return (
    <>
      <PageHeader
        title="配送一覧"
        description="配送予定、通知状況、顧客回答、リスクを一覧で確認します。デフォルトは本日から14日後までの配送予定です。"
        actions={
          <>
            <Link
              href="/dashboard/shipments/import"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "pill-action rounded-full bg-white"
              )}
            >
              <FileUp className="size-4" />
              CSVアップロード
            </Link>
            <Link
              href="/dashboard/shipments/new"
              className={cn(
                buttonVariants(),
                "pill-action rounded-full bg-[#00754a] hover:bg-[#006241]"
              )}
            >
              <Plus className="size-4" />
              新規登録
            </Link>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-4">
        {statLabels.map((item) => (
          <Card key={item.key} className="card-shadow rounded-xl border-0">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-2 text-3xl font-semibold text-[#006241]">
                {stats[item.key]}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="card-shadow rounded-xl border-0">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle className="text-xl text-[#006241]">配送管理</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-9 rounded-full bg-white pl-9 sm:w-72"
                  placeholder="顧客名・住所・電話番号で検索"
                />
              </div>
              <Button variant="outline" className="pill-action rounded-full bg-white">
                <Download className="size-4" />
                CSV出力
              </Button>
              <Button className="pill-action rounded-full bg-[#00754a] hover:bg-[#006241]">
                <Mail className="size-4" />
                一括通知
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            {["すべて", "要対応", "未回答", "通知可能", "回答済み"].map(
              (filter) => (
                <button
                  key={filter}
                  className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-muted-foreground transition hover:border-[#00754a] hover:text-[#006241]"
                >
                  {filter}
                </button>
              )
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#f9f9f9]">
                  <TableHead>配送予定日</TableHead>
                  <TableHead>顧客</TableHead>
                  <TableHead>住所</TableHead>
                  <TableHead>ステータス</TableHead>
                  <TableHead>リスク</TableHead>
                  <TableHead>受取/置き配</TableHead>
                  <TableHead>最終更新</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {shipments.map((shipment) => (
                  <TableRow key={shipment.id} className="hover:bg-[#f2f0eb]/70">
                    <TableCell className="whitespace-nowrap font-medium">
                      <Link
                        href={`/dashboard/shipments/${shipment.id}`}
                        className="text-[#006241] hover:underline"
                      >
                        {shipment.scheduledDeliveryDate}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {shipment.scheduledTimeWindow}
                      </p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <p className="font-medium">{shipment.recipientName}</p>
                      <p className="text-xs text-muted-foreground">
                        {shipment.recipientPhone || shipment.recipientEmail}
                      </p>
                    </TableCell>
                    <TableCell className="min-w-72">
                      {shipment.addressLine1} {shipment.addressLine2}
                    </TableCell>
                    <TableCell>
                      <ShipmentStatusBadge status={shipment.status} />
                      <p className="mt-1 text-xs text-muted-foreground">
                        {shipment.notificationStatus}
                      </p>
                    </TableCell>
                    <TableCell>
                      <RiskBadge risk={shipment.riskStatus} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm">
                      <p>受取: {shipment.canReceive}</p>
                      <p className="text-muted-foreground">
                        置き配: {shipment.allowDoorDrop}
                      </p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {shipment.lastUpdated}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/dashboard/shipments/${shipment.id}`}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "icon" }),
                          "rounded-full"
                        )}
                        aria-label={`${shipment.recipientName} の詳細`}
                      >
                        <MoreHorizontal className="size-4" />
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
