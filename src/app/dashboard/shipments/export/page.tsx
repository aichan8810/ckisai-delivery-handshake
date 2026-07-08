import { Download } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ExportShipmentsPage() {
  return (
    <>
      <PageHeader
        title="配送メモCSV出力"
        description="一覧の絞り込み条件に基づいて、配送担当者向けのメモCSVを出力します。"
      />
      <Card className="card-shadow rounded-xl border-0">
        <CardHeader>
          <CardTitle className="text-[#006241]">出力設定</CardTitle>
          <CardDescription>
            文字コードはUTF-8 BOM付き、ファイル名は delivery-notes-YYYYMMDD-HHmm.csv です。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-muted-foreground">
            出力時は shipment_events に export_delivery_notes を記録します。
          </div>
          <Button className="pill-action rounded-full bg-[#00754a] hover:bg-[#006241]">
            <Download className="size-4" />
            CSVを出力
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
