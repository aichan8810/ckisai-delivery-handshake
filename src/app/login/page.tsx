import Link from "next/link"
import { ArrowRight, LockKeyhole, PackageCheck } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[0.9fr_1.1fr]">
      <section className="hidden bg-[#1e3932] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-full bg-[#00754a]">
            <PackageCheck className="size-6" />
          </div>
          <span className="text-lg font-semibold">Delivery Handshake</span>
        </div>
        <div className="max-w-lg space-y-4">
          <p className="text-sm font-semibold text-white/70">Business Login</p>
          <h1 className="text-4xl font-semibold leading-tight">
            出荷前に、確認すべき配送だけを見つける。
          </h1>
          <p className="leading-7 text-white/70">
            MVPではメールアドレスとパスワードでログインします。
            未所属ユーザーは管理画面へ入れない設計です。
          </p>
        </div>
        <p className="text-xs text-white/60">Supabase Auth integration pending</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <Card className="card-shadow w-full max-w-md rounded-xl border-0">
          <CardHeader className="space-y-2">
            <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-[#d4e9e2] text-[#006241]">
              <LockKeyhole className="size-5" />
            </div>
            <CardTitle className="text-2xl text-[#006241]">ログイン</CardTitle>
            <CardDescription>
              事業者アカウントで管理画面にアクセスします。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">メールアドレス</Label>
              <Input id="email" type="email" placeholder="admin@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">パスワード</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <Button className="pill-action h-11 w-full rounded-full bg-[#00754a] hover:bg-[#006241]">
              ログイン
              <ArrowRight className="size-4" />
            </Button>
            <div className="flex items-center justify-between text-sm">
              <Link href="/" className="text-muted-foreground hover:text-[#006241]">
                トップへ戻る
              </Link>
              <Link
                href="/dashboard/shipments"
                className={cn(
                  buttonVariants({ variant: "link" }),
                  "h-auto p-0 text-[#00754a]"
                )}
              >
                デモ画面を見る
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
