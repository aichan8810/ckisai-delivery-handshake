import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clipboard,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { RiskBadge, ShipmentStatusBadge } from "@/components/dashboard/status-badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getShipment } from "@/lib/shipments/mock-data"
import { cn } from "@/lib/utils"

const events = [
  { label: "preference_submitted", note: "顧客が回答を送信", time: "2026-07-09 09:40" },
  { label: "public_url_opened", note: "回答URLにアクセス", time: "2026-07-09 09:32" },
  { label: "notification_sent", note: "メール通知を送信", time: "2026-07-09 09:12" },
  { label: "shipment_created", note: "配送予定を作成", time: "2026-07-08 18:00" },
]

export default async function ShipmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const shipment = getShipment(id)

  if (!shipment) {
    notFound()
  }

  return (
    <>
      <Link
        href="/dashboard/shipments"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "w-fit rounded-full text-[#006241]"
        )}
      >
        <ArrowLeft className="size-4" />
        配送一覧へ戻る
      </Link>

      <PageHeader
        title={`${shipment.recipientName} 様の配送`}
        description="顧客情報、配送予定、回答内容、通知ログ、イベント履歴を確認します。"
        actions={
          <>
            <Button variant="outline" className="pill-action rounded-full bg-white">
              <Clipboard className="size-4" />
              URLコピー
            </Button>
            <Button className="pill-action rounded-full bg-[#00754a] hover:bg-[#006241]">
              <Send className="size-4" />
              通知再送
            </Button>
          </>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card className="card-shadow rounded-xl border-0">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div>
                <CardTitle className="text-[#006241]">配送概要</CardTitle>
                <CardDescription>{shipment.id}</CardDescription>
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                <ShipmentStatusBadge status={shipment.status} />
                <RiskBadge risk={shipment.riskStatus} />
              </div>
            </CardHeader>
            <CardContent className="grid gap-5 md:grid-cols-2">
              <InfoItem
                icon={CalendarDays}
                label="配送予定"
                value={`${shipment.scheduledDeliveryDate} ${shipment.scheduledTimeWindow}`}
              />
              <InfoItem
                icon={Mail}
                label="通知"
                value={`${shipment.notificationStatus} ${shipment.lastNotifiedAt}`}
              />
              <InfoItem
                icon={Phone}
                label="連絡先"
                value={`${shipment.recipientPhone || "電話なし"} / ${
                  shipment.recipientEmail || "メールなし"
                }`}
              />
              <InfoItem
                icon={MapPin}
                label="配送先"
                value={`${shipment.postalCode} ${shipment.addressLine1} ${shipment.addressLine2}`}
              />
            </CardContent>
          </Card>

          <Card className="card-shadow rounded-xl border-0">
            <CardHeader>
              <CardTitle className="text-[#006241]">顧客回答</CardTitle>
              <CardDescription>
                期限内であれば顧客は再回答でき、最新内容で上書きされます。
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <Answer label="受取可否" value={shipment.canReceive} />
              <Answer label="置き配" value={shipment.allowDoorDrop} />
              <Answer label="宅配ボックス" value={shipment.allowDeliveryBox} />
              <div className="rounded-xl bg-[#f9f9f9] p-4 md:col-span-3">
                <p className="text-sm font-semibold text-[#006241]">配送メモ</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {shipment.deliveryNote || "未入力"}
                </p>
                <Separator className="my-4" />
                <p className="text-sm font-semibold text-[#006241]">住所補足</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {shipment.entranceNote || "未入力"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="card-shadow rounded-xl border-0 bg-[#1e3932] text-white">
            <CardHeader>
              <CardTitle>公開回答URL</CardTitle>
              <CardDescription className="text-white/70">
                配送予定日から7日後まで有効です。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="break-all rounded-xl bg-white/10 p-3 text-sm text-white/80">
                {shipment.publicUrl}
              </div>
              <Button className="pill-action h-10 w-full rounded-full bg-white text-[#00754a] hover:bg-white/90">
                <Clipboard className="size-4" />
                コピー
              </Button>
            </CardContent>
          </Card>

          <Card className="card-shadow rounded-xl border-0">
            <CardHeader>
              <CardTitle className="text-[#006241]">イベント履歴</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {events.map((event) => (
                <div key={`${event.label}-${event.time}`} className="flex gap-3">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#d4e9e2] text-[#006241]">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{event.note}</p>
                    <p className="text-xs text-muted-foreground">{event.label}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </section>
    </>
  )
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarDays
  label: string
  value: string
}) {
  return (
    <div className="flex gap-3 rounded-xl bg-[#f9f9f9] p-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-[#00754a]" />
      <div>
        <p className="text-sm font-semibold text-[#006241]">{label}</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{value}</p>
      </div>
    </div>
  )
}

function Answer({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#d4e9e2]/55 p-4">
      <p className="text-sm text-[#006241]/80">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-[#006241]">{value}</p>
    </div>
  )
}
