export interface BreadcrumbSegment {
  title: string
  url: string
  isActive: boolean
}

/**
 * Generate breadcrumb segments from navigation data based on current pathname
 * @param navItems - Array of navigation items from sidebar
 * @param pathname - Current pathname from usePathname() or router
 * @returns Array of breadcrumb segments
 */
export function generateBreadcrumbs(
  navItems: Array<{
    title: string
    url: string
    items?: Array<{
      title: string
      url: string
    }>
  }>,
  pathname: string
): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = []

  // Always add home/dashboard as first segment
  segments.push({
    title: "Home",
    url: "/dashboard",
    isActive: pathname === "/dashboard",
  })

  // If we're on the home page, return early
  if (pathname === "/dashboard" || pathname === "/") {
    return segments
  }

  console.log(navItems);
  
  // Find matching nav item and sub-item
  for (const item of navItems) {
    // Check if current path matches the main item
    if (pathname === item.url) {
      segments.push({
        title: item.title,
        url: item.url,
        isActive: true,
      })
      return segments
    }

    // Check sub-items if they exist
    if (item.items && item.items.length > 0) {
      for (const subItem of item.items) {
        if (pathname === subItem.url) {
          // Add parent item first
          segments.push({
            title: item.title,
            url: item.url,
            isActive: false,
          })
          // Then add the active sub-item
          segments.push({
            title: subItem.title,
            url: subItem.url,
            isActive: true,
          })
          return segments
        }
      }

      // Check if pathname starts with the item's URL (for dynamic routes)
      if (pathname.startsWith(item.url + "/")) {
        segments.push({
          title: item.title,
          url: item.url,
          isActive: false,
        })

        // Try to match sub-items by checking if pathname starts with sub-item URL
        const matchingSubItem = item.items.find((subItem) =>
          pathname.startsWith(subItem.url)
        )

        if (matchingSubItem) {
          segments.push({
            title: matchingSubItem.title,
            url: matchingSubItem.url,
            isActive: pathname === matchingSubItem.url,
          })
        }

        // If there are more path segments, add them as additional breadcrumbs
        const remainingPath = pathname.replace(
          matchingSubItem ? matchingSubItem.url : item.url,
          ""
        )
        if (remainingPath && remainingPath !== "/") {
          const pathParts = remainingPath.split("/").filter(Boolean)
          pathParts.forEach((part, index) => {
            const isLast = index === pathParts.length - 1
            const url = matchingSubItem
              ? `${matchingSubItem.url}/${pathParts.slice(0, index + 1).join("/")}`
              : `${item.url}/${pathParts.slice(0, index + 1).join("/")}`

            segments.push({
              title: formatPathSegment(part),
              url: url,
              isActive: isLast,
            })
          })
        }

        return segments
      }
    }
  }

  // Fallback: Generate breadcrumbs from URL path segments
  const pathSegments = pathname.split("/").filter(Boolean)

  pathSegments.forEach((segment, index) => {
    if (segment === "dashboard") return // Skip dashboard since it's already added

    const isLast = index === pathSegments.length - 1
    const url = "/" + pathSegments.slice(0, index + 1).join("/")

    segments.push({
      title: formatPathSegment(segment),
      url: url,
      isActive: isLast,
    })
  })

  return segments
}

/**
 * Format a URL path segment into a readable title
 * @param segment - URL path segment
 * @returns Formatted title
 */
function formatPathSegment(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

/**
 * Get the current page title from breadcrumbs
 * @param breadcrumbs - Array of breadcrumb segments
 * @returns Current page title
 */
export function getCurrentPageTitle(breadcrumbs: BreadcrumbSegment[]): string {
  const activeBreadcrumb = breadcrumbs.find((b) => b.isActive)
  return activeBreadcrumb?.title || breadcrumbs[breadcrumbs.length - 1]?.title || "Dashboard"
}
