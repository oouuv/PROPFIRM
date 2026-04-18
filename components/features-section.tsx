import { Card, CardContent } from "@/components/ui/card"
import { BarChart3, BookOpen, Shield, Users, Zap, Target } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "平台规则对比",
    description: "详尽对比各大 Prop Firm 的交易规则、分成比例和考核标准",
  },
  {
    icon: Shield,
    title: "风险管理指南",
    description: "深入解析风控规则，帮助您合理规划交易策略和资金管理",
  },
  {
    icon: BookOpen,
    title: "交易资源归档",
    description: "整合优质交易教程、策略分享和市场分析资源",
  },
  {
    icon: Users,
    title: "社区交流",
    description: "连接全球交易者，分享经验心得和交易技巧",
  },
  {
    icon: Zap,
    title: "实时更新",
    description: "第一时间获取平台政策变更和行业动态信息",
  },
  {
    icon: Target,
    title: "个性化推荐",
    description: "根据您的交易风格和目标，推荐最适合的平台",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            我们的核心优势
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            为交易者提供全方位的平台信息和专业资源支持
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <feature.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
