import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm text-muted-foreground">探索 20+ 优质自营交易平台</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </div>

          {/* Heading */}
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            专业自营交易平台
            <br />
            <span className="text-muted-foreground">一站式导航与资源中心</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            全面了解各大 Prop Firm 平台规则，获取专业交易资源，开启您的自营交易之旅。
            我们提供详尽的平台对比、规则解读和交易策略分享。
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90">
              浏览平台规则
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">
              了解更多
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
