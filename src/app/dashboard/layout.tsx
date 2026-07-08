import Link from "next/link"
import {
  Bell,
  Building2,
  ClipboardList,
  FileDown,
  LogOut,
  Package,
  Settings,
  Upload,
} from "lucide-react"

import { Separator } from "@/components/ui/separator"

const navigation = [
  { href: "/dashboard/shipments", label: "配送一覧", icon: Package },
  { href: "/dashboard/shipments/new", label: "新規登録", icon: ClipboardList },
  { href: "/dashboard/shipments/import", label: "CSVアップロード", icon: Upload },
  { href: "/dashboard/shipments/export", label: "CSV出力", icon: FileDown },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col bg-[#1e3932] text-white lg:flex">
        <div className="px-7 py-7">
          <Link href="/dashboard/shipments" className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#00754a] shadow-[0_0_6px_rgba(0,0,0,0.24),0_8px_12px_rgba(0,0,0,0.14)]">
              <Package className="size-5" />
            </div>
            <p className="text-lg font-semibold leading-tight">
              Delivery
              <br />
              Handshake
            </p>
          </Link>
        </div>
        <Separator className="bg-white/15" />
        <nav className="flex flex-1 flex-col gap-1 px-4 py-5">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="space-y-4 px-7 py-6">
          <div className="rounded-xl bg-white/10 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Building2 className="size-4" />
              Kikisai Foods
            </div>
            <p className="mt-2 text-xs leading-5 text-white/70">
              admin / operator / viewer の権限設計に沿った事業者管理画面です。
            </p>
          </div>
          <div className="flex items-center justify-between text-white/70">
            <Settings className="size-4" />
            <Bell className="size-4" />
            <LogOut className="size-4" />
          </div>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="nav-shadow sticky top-0 z-20 flex h-16 items-center justify-between bg-white px-4 lg:hidden">
          <Link
            href="/dashboard/shipments"
            className="flex items-center gap-2 font-semibold text-[#006241]"
          >
            <Package className="size-5" />
            Delivery Handshake
          </Link>
          <Link
            href="/dashboard/shipments/new"
            className="rounded-full bg-[#00754a] px-3 py-1.5 text-sm font-semibold text-white active:scale-95"
          >
            新規
          </Link>
        </header>
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
