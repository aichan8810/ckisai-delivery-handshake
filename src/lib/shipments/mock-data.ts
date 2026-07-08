import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  Clock3,
  PackageCheck,
  Send,
  XCircle,
} from "lucide-react"

export type ShipmentStatus =
  | "draft"
  | "ready"
  | "notified"
  | "responded"
  | "needs_action"
  | "completed"
  | "cancelled"

export type RiskStatus = "low" | "medium" | "high"

export type Shipment = {
  id: string
  recipientName: string
  recipientPhone: string
  recipientEmail: string
  postalCode: string
  addressLine1: string
  addressLine2: string
  scheduledDeliveryDate: string
  scheduledTimeWindow: string
  status: ShipmentStatus
  riskStatus: RiskStatus
  notificationStatus: "未通知" | "送信済み" | "失敗" | "URLアクセスあり"
  canReceive: "可" | "不可" | "未回答" | "変更希望"
  allowDoorDrop: "可" | "不可" | "未回答"
  allowDeliveryBox: "可" | "不可" | "なし" | "未回答"
  lastUpdated: string
  lastNotifiedAt: string
  publicUrl: string
  deliveryNote: string
  entranceNote: string
}

export const shipments: Shipment[] = [
  {
    id: "shp_1001",
    recipientName: "山田 太郎",
    recipientPhone: "090-1234-5678",
    recipientEmail: "yamada@example.com",
    postalCode: "150-0001",
    addressLine1: "東京都渋谷区神宮前1-2-3",
    addressLine2: "青山ハイツ 101",
    scheduledDeliveryDate: "2026-08-01",
    scheduledTimeWindow: "18-20",
    status: "responded",
    riskStatus: "low",
    notificationStatus: "URLアクセスあり",
    canReceive: "可",
    allowDoorDrop: "可",
    allowDeliveryBox: "不可",
    lastUpdated: "2026-07-09 09:40",
    lastNotifiedAt: "2026-07-09 09:12",
    publicUrl: "https://delivery-handshake.example/r/dh_demo_1001",
    deliveryNote: "玄関前に置き配可。冷凍品のため日陰側へ。",
    entranceNote: "オートロックは宅配ボックス横の呼び出し盤を使用。",
  },
  {
    id: "shp_1002",
    recipientName: "佐藤 花子",
    recipientPhone: "080-1111-2222",
    recipientEmail: "",
    postalCode: "160-0022",
    addressLine1: "東京都新宿区新宿3-4-5",
    addressLine2: "",
    scheduledDeliveryDate: "2026-07-10",
    scheduledTimeWindow: "午前中",
    status: "needs_action",
    riskStatus: "high",
    notificationStatus: "送信済み",
    canReceive: "変更希望",
    allowDoorDrop: "不可",
    allowDeliveryBox: "なし",
    lastUpdated: "2026-07-09 08:24",
    lastNotifiedAt: "2026-07-08 17:05",
    publicUrl: "https://delivery-handshake.example/r/dh_demo_1002",
    deliveryNote: "午前中は不在。18時以降を希望。電話確認希望あり。",
    entranceNote: "",
  },
  {
    id: "shp_1003",
    recipientName: "鈴木 一郎",
    recipientPhone: "",
    recipientEmail: "suzuki@example.com",
    postalCode: "220-0012",
    addressLine1: "神奈川県横浜市西区みなとみらい2-1",
    addressLine2: "MMタワー 24F",
    scheduledDeliveryDate: "2026-07-12",
    scheduledTimeWindow: "14-16",
    status: "notified",
    riskStatus: "medium",
    notificationStatus: "送信済み",
    canReceive: "未回答",
    allowDoorDrop: "未回答",
    allowDeliveryBox: "未回答",
    lastUpdated: "2026-07-09 07:50",
    lastNotifiedAt: "2026-07-09 07:50",
    publicUrl: "https://delivery-handshake.example/r/dh_demo_1003",
    deliveryNote: "",
    entranceNote: "",
  },
  {
    id: "shp_1004",
    recipientName: "高橋 美咲",
    recipientPhone: "070-9876-5432",
    recipientEmail: "takahashi@example.com",
    postalCode: "330-0846",
    addressLine1: "埼玉県さいたま市大宮区大門町1-1",
    addressLine2: "201",
    scheduledDeliveryDate: "2026-07-15",
    scheduledTimeWindow: "指定なし",
    status: "ready",
    riskStatus: "medium",
    notificationStatus: "未通知",
    canReceive: "未回答",
    allowDoorDrop: "未回答",
    allowDeliveryBox: "未回答",
    lastUpdated: "2026-07-08 18:12",
    lastNotifiedAt: "",
    publicUrl: "https://delivery-handshake.example/r/dh_demo_1004",
    deliveryNote: "",
    entranceNote: "",
  },
]

export const statusLabels: Record<ShipmentStatus, string> = {
  draft: "下書き",
  ready: "通知可能",
  notified: "通知済み",
  responded: "回答済み",
  needs_action: "要対応",
  completed: "完了",
  cancelled: "キャンセル",
}

export const statusIcons = {
  draft: CircleDashed,
  ready: PackageCheck,
  notified: Send,
  responded: CheckCircle2,
  needs_action: AlertTriangle,
  completed: CheckCircle2,
  cancelled: XCircle,
} satisfies Record<ShipmentStatus, typeof Clock3>

export function getShipment(id: string) {
  return shipments.find((shipment) => shipment.id === id)
}

export function getDashboardStats() {
  return {
    total: shipments.length,
    needsAction: shipments.filter((shipment) => shipment.status === "needs_action")
      .length,
    unanswered: shipments.filter(
      (shipment) =>
        shipment.status === "ready" || shipment.status === "notified"
    ).length,
    responded: shipments.filter((shipment) => shipment.status === "responded")
      .length,
  }
}
