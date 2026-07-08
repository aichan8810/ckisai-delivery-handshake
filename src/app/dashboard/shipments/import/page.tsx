import { FileText, Upload } from "lucide-react"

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

export default function ImportShipmentsPage() {
  return (
    <>
      <PageHeader
        title="CSVアップロード"
        description="UTF-8、最大1,000行、2MBまで。正常行だけ登録し、エラー行は行番号と理由を表示します。"
      />

      <Card className="card-shadow rounded-xl border-0">
        <CardHeader>
          <CardTitle className="text-[#006241]">インポートファイル</CardTitle>
          <CardDescription>
            必須カラムは recipient_name と address_line1 です。
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-xl border border-dashed border-[#00754a]/30 bg-[#d4e9e2]/40 p-8 text-center">
            <FileText className="mx-auto size-10 text-[#00754a]" />
            <p className="mt-4 font-semibold">CSVファイルを選択</p>
            <p className="mt-2 text-sm text-muted-foreground">
              recipient_name, recipient_phone, recipient_email, postal_code,
              address_line1, address_line2, scheduled_delivery_date,
              scheduled_time_window
            </p>
            <div className="mx-auto mt-6 max-w-sm space-y-2 text-left">
              <Label htmlFor="csv">CSVファイル</Label>
              <Input id="csv" type="file" accept=".csv" />
            </div>
          </div>
          <div className="space-y-4">
            <Card className="rounded-xl border bg-[#f9f9f9]">
              <CardContent className="space-y-2 p-4 text-sm">
                <p className="font-semibold text-[#006241]">バリデーション</p>
                <p className="text-muted-foreground">
                  日付形式は YYYY-MM-DD のみ対応。電話番号はハイフン・空白・全角数字を正規化します。
                </p>
              </CardContent>
            </Card>
            <Button className="pill-action h-11 w-full rounded-full bg-[#00754a] hover:bg-[#006241]">
              <Upload className="size-4" />
              インポート実行
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
