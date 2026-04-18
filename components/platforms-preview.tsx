import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"

const platforms = [
  {
    name: "FTMO",
    description: "全球领先的自营交易平台，提供高达40万美元账户",
    profitSplit: "80%",
    maxAccount: "$400,000",
    highlight: "最受欢迎",
  },
  {
    name: "The Funded Trader",
    description: "灵活的考核机制，支持多种交易风格",
    profitSplit: "90%",
    maxAccount: "$600,000",
    highlight: "高分成",
  },
  {
    name: "MyForexFunds",
    description: "低门槛入门，适合新手交易者",
    profitSplit: "85%",
    maxAccount: "$300,000",
    highlight: "新手友好",
  },
  {
    name: "True Forex Funds",
    description: "无时间限制考核，灵活的交易条件",
    profitSplit: "80%",
    maxAccount: "$400,000",
    highlight: "无时间限制",
  },
]

export function PlatformsPreview() {
  return (
    <section className="bg-secondary/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              热门平台推荐
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              探索经过验证的优质自营交易平台
            </p>
          </div>
          <Link href="/rules">
            <Button variant="outline" className="gap-2 rounded-full">
              查看全部平台
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => (
            <Card
              key={platform.name}
              className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  {platform.highlight}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {platform.name}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {platform.description}
                </p>
                <div className="mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">分成比例</span>
                    <span className="font-medium text-foreground">{platform.profitSplit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">最大账户</span>
                    <span className="font-medium text-foreground">{platform.maxAccount}</span>
                  </div>
                </div>
                <Link href={`/rules#${platform.name.toLowerCase().replace(/\s/g, '-')}`}>
                  <Button variant="ghost" className="w-full gap-2 text-sm">
                    查看规则
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
