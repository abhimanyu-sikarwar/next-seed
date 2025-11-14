import { Separator } from "@/components/ui/separator"
import { navItems, siteSettings } from "@ghoose/config"
import { MobileNav } from "./mobile-nav"
import { ModeSwitcher } from "./mode-switcher"
import { CommandMenu } from "./command-menu"
import { UserNav } from "./user-nav"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumb"
import { navigationConfig } from "@/lib/navigation-config"
import { JSX, Suspense } from "react"

export function SiteHeader({ hideSidebar }: { hideSidebar: boolean }): JSX.Element {
  return (
    <header className="bg-background sticky top-0 z-50 w-full">
      <div className="container-wrapper 3xl:fixed:px-0 px-6">
        <div className="3xl:fixed:container flex h-(--header-height) items-center gap-2 **:data-[slot=separator]:!h-4">
          {
            siteSettings.siteName
          }
          <MobileNav
            // tree={pageTree}
            items={navItems}
            className="flex md:hidden"
          />
          <div className="flex items-center gap-2 px-4 hidden md:flex">
            {
              !hideSidebar && <>
                <SidebarTrigger className="-ml-1" />
                <DynamicBreadcrumb
                  navItems={navigationConfig.navMain.map(({ title, url, items }) => ({
                    title,
                    url,
                    items
                  }))}
                  className="hidden lg:flex"
                />
              </>
            }
          </div>
          <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
            <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
              <CommandMenu
                navItems={navItems}
              />
            </div>
            <Separator
              orientation="vertical"
              className="ml-2 hidden lg:block"
            />
            <Separator orientation="vertical" className="3xl:flex hidden" />
            <UserNav />
            <Separator orientation="vertical" />
            <ModeSwitcher />
          </div>
        </div>
      </div>
    </header>
  )
}
