import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background relative z-10 flex min-h-svh flex-col">
      <SiteHeader hideSidebar={true} />
      <main className="min-h-[calc(100vh-(var(--header-height)+var(--header-height)))] gap-6 py-3 px-6">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}