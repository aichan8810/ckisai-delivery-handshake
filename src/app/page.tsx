import Link from "next/link"
import { ArrowRight, CheckCircle2, PackageCheck } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-between bg-[#1e3932] p-6 text-white sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#00754a] shadow-[0_0_6px_rgba(0,0,0,0.24),0_8px_12px_rgba(0,0,0,0.14)]">
              <PackageCheck className="size-6" />
            </div>
            <span className="text-lg font-semibold">Delivery Handshake</span>
          </div>
          <div className="my-16 max-w-xl space-y-6">
            <p className="text-sm font-semibold text-white/70">
              配送前の確認を、30秒で。
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-5xl">
              未回答、住所補足、置き配可否を出荷前に見える化。
            </h1>
            <p className="text-base leading-8 text-white/70">
              CSVまたは手入力で配送予定を登録し、顧客回答URLをメール/SMSで送信。
              事業者は回答状況と要対応フラグを一覧で確認できます。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard/shipments"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "pill-action bg-white px-5 text-[#00754a] hover:bg-white/90"
                )}
              >
                管理画面を見る
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "pill-action border-white bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
                )}
              >
                ログイン
              </Link>
            </div>
          </div>
          <p className="text-xs text-white/60">MVP business dashboard preview</p>
        </div>
        <div className="flex items-center justify-center p-6 sm:p-10">
          <Card className="card-shadow w-full max-w-xl rounded-xl border-0">
            <CardContent className="space-y-6 p-6 sm:p-8">
              {[
                "配送予定を登録",
                "顧客回答URLを発行",
                "通知送信とログ保存",
                "要対応を一覧で確認",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[#00754a]" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
              <Button className="pill-action h-11 w-full rounded-full bg-[#00754a] text-white hover:bg-[#006241]">
                初期MVPスコープ
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
