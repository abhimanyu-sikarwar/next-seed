"use client"

import { usePathname } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { generateBreadcrumbs } from "@/lib/utils/breadcrumb"
import { type BreadcrumbNavItem } from "@/lib/navigation-config"
import { Fragment, JSX } from "react"
import { Separator } from "@/components/ui/separator"

interface DynamicBreadcrumbProps {
  navItems: BreadcrumbNavItem[]
  className?: string
}

export function DynamicBreadcrumb({ navItems, className }: DynamicBreadcrumbProps): JSX.Element | null {
  const pathname = usePathname()
  const breadcrumbs = generateBreadcrumbs(navItems, pathname)

  // Don't show breadcrumbs if there's only the home segment
  if (breadcrumbs.length <= 1) {
    return null
  }

  return (
    <Fragment>
      <Separator
        orientation="vertical"
        className="mr-2 data-[orientation=vertical]:h-4 hidden lg:flex"
      />
      <Breadcrumb className={className}>
        <BreadcrumbList>
          {breadcrumbs.map((segment, index) => {
            const isLast = index === breadcrumbs.length - 1

            return (
              <Fragment key={segment.url}>
                <BreadcrumbItem className={index === 0 ? "hidden md:block" : ""}>
                  {isLast ? (
                    <BreadcrumbPage>{segment.title}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink href={segment.url}>
                      {segment.title}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator className="hidden md:block" />}
              </Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </Fragment>
  )
}
