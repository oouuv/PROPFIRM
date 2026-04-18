import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ResourcesArchive } from "@/components/resources-archive"

export const metadata = {
  title: "交易资源 - PropHub",
  description: "专业交易教程、策略分享、市场分析和工具推荐",
}

export default function ResourcesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ResourcesArchive />
      <Footer />
    </main>
  )
}
