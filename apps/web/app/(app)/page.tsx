import { Loader2 } from "lucide-react"
import { Suspense } from "react"

export default function Page() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    }>
      hom1
      {/* <HomePageContent /> */}
    </Suspense>
  )
}
