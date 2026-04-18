import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PlatformRules } from "@/components/platform-rules"

export const metadata = {
  title: "平台规则 - PropHub",
  description: "全面了解各大 Prop Firm 自营交易平台的规则、分成比例和考核标准",
}

export default function RulesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <PlatformRules />
      <Footer />
    </main>
  )
}
