import { Save, Send } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function NewShipmentPage() {
  return (
    <>
      <PageHeader
        title="配送新規登録"
        description="MVPでは顧客名と住所が揃った時点で通知可能ステータスとして扱います。"
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="card-shadow rounded-xl border-0">
          <CardHeader>
            <CardTitle className="text-[#006241]">配送情報</CardTitle>
            <CardDescription>
              顧客へ送る回答URLの発行に必要な情報を入力します。
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="recipientName">顧客名</Label>
              <Input id="recipientName" placeholder="山田 太郎" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scheduledDeliveryDate">配送予定日</Label>
              <Input id="scheduledDeliveryDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipientPhone">電話番号</Label>
              <Input id="recipientPhone" placeholder="090-1234-5678" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipientEmail">メールアドレス</Label>
              <Input id="recipientEmail" type="email" placeholder="customer@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postalCode">郵便番号</Label>
              <Input id="postalCode" placeholder="150-0001" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scheduledTimeWindow">配送時間帯</Label>
              <Input id="scheduledTimeWindow" placeholder="18-20" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="addressLine1">住所1</Label>
              <Input id="addressLine1" placeholder="東京都渋谷区神宮前1-2-3" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="addressLine2">住所2</Label>
              <Input id="addressLine2" placeholder="建物名・部屋番号" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="addressNote">社内メモ</Label>
              <Textarea id="addressNote" placeholder="配送担当者へ共有する補足" />
            </div>
          </CardContent>
        </Card>

        <aside className="space-y-4">
          <Card className="card-shadow rounded-xl border-0 bg-[#1e3932] text-white">
            <CardHeader>
              <CardTitle>登録後の処理</CardTitle>
              <CardDescription className="text-white/70">
                public_token を発行し、通知可能状態にします。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="pill-action h-11 w-full rounded-full bg-white text-[#00754a] hover:bg-white/90">
                <Save className="size-4" />
                下書き保存
              </Button>
              <Button className="pill-action h-11 w-full rounded-full bg-[#00754a] hover:bg-[#006241]">
                <Send className="size-4" />
                登録して通知へ
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </>
  )
}
