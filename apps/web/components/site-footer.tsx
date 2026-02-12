import { Separator } from "@/components/ui/separator";
import { LEGAL_PAGES, siteSettings } from "@ghoose/config";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="group-has-[.section-soft]/body:bg-surface/40 3xl:fixed:bg-transparent group-has-[.docs-nav]/body:pb-20 group-has-[.docs-nav]/body:sm:pb-0 dark:bg-transparent">
      <div className="container-wrapper px-4 xl:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between h-13">
          <div className="flex items-center justify-end">
            <div className="text-muted-foreground w-full px-1 text-center text-xs  sm:text-sm">
              Built by{" "}
              <a
                href={siteSettings.social.twitter.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                {siteSettings.siteName}
              </a>{" "}
              . The source code is available on{" "}
              <a
                href={siteSettings.social.github.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                GitHub
              </a>
              .
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1 justify-end text-xs text-muted-foreground sm:text-sm">
            {
              LEGAL_PAGES.map(ele => (
                <Link key={ele.slug} href={`/legal/${ele.slug}`} className="flex items-center justify-between h-5">
                  {ele.name}
                  <Separator
                    orientation="vertical"
                    className="hidden lg:block ml-2"
                  />
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </footer>
  )
}
