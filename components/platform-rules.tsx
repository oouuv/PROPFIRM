"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion"
import { Check, X, ExternalLink, Search } from "lucide-react"

const platforms = [
  {
    id: "ftmo",
    name: "FTMO",
    logo: "F",
    description: "全球最知名的自营交易平台之一，成立于2015年，总部位于捷克布拉格",
    profitSplit: "80%",
    maxAccount: "$400,000",
    minAccount: "$10,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "10%",
    profitTarget: "10%",
    challenges: [
      {
        name: "FTMO Challenge",
        price: "$155 - $1,080",
        duration: "30天",
        target: "10%",
      },
      {
        name: "Verification",
        price: "免费",
        duration: "60天",
        target: "5%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数", "加密货币", "股票"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: true },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: true },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["最受欢迎", "历史悠久"],
  },
  {
    id: "tft",
    name: "The Funded Trader",
    logo: "T",
    description: "提供灵活考核机制的新兴平台，以高分成比例著称",
    profitSplit: "90%",
    maxAccount: "$600,000",
    minAccount: "$5,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "10%",
    profitTarget: "10%",
    challenges: [
      {
        name: "Standard Challenge",
        price: "$65 - $549",
        duration: "35天",
        target: "8%",
      },
      {
        name: "Rapid Challenge",
        price: "$99 - $899",
        duration: "无限期",
        target: "8%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数", "加密货币"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: true },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: false },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["高分成", "灵活规则"],
  },
  {
    id: "mff",
    name: "MyForexFunds",
    logo: "M",
    description: "以低门槛入门和新手友好著称的平台",
    profitSplit: "85%",
    maxAccount: "$300,000",
    minAccount: "$5,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "12%",
    profitTarget: "8%",
    challenges: [
      {
        name: "Evaluation",
        price: "$49 - $499",
        duration: "30天",
        target: "8%",
      },
      {
        name: "Rapid",
        price: "$84 - $839",
        duration: "无限期",
        target: "8%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: false },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: true },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["新手友好", "低门槛"],
  },
  {
    id: "tff",
    name: "True Forex Funds",
    logo: "TF",
    description: "无时间限制考核，给交易者最大的灵活性",
    profitSplit: "80%",
    maxAccount: "$400,000",
    minAccount: "$10,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "10%",
    profitTarget: "8%",
    challenges: [
      {
        name: "2-Step Challenge",
        price: "$99 - $549",
        duration: "无限期",
        target: "8% / 5%",
      },
      {
        name: "1-Step Challenge",
        price: "$149 - $899",
        duration: "无限期",
        target: "10%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数", "加密货币"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: true },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: true },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["无时间限制", "灵活考核"],
  },
  {
    id: "e8",
    name: "E8 Funding",
    logo: "E8",
    description: "提供多种账户类型和灵活规则的平台",
    profitSplit: "80%",
    maxAccount: "$400,000",
    minAccount: "$25,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "8%",
    profitTarget: "8%",
    challenges: [
      {
        name: "E8 Track",
        price: "$228 - $588",
        duration: "无限期",
        target: "8%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数", "加密货币"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: true },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: true },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["多账户类型", "即时出金"],
  },
  {
    id: "funding-pips",
    name: "Funding Pips",
    logo: "FP",
    description: "以优质客服和快速出金著称的新兴平台",
    profitSplit: "90%",
    maxAccount: "$300,000",
    minAccount: "$5,000",
    tradingPeriod: "无限期",
    dailyLoss: "5%",
    maxLoss: "10%",
    profitTarget: "8%",
    challenges: [
      {
        name: "2-Phase Evaluation",
        price: "$59 - $499",
        duration: "无限期",
        target: "8% / 5%",
      },
    ],
    allowedInstruments: ["外汇", "商品", "指数", "加密货币"],
    restrictions: [
      { rule: "允许持仓过周末", allowed: true },
      { rule: "允许新闻交易", allowed: true },
      { rule: "允许EA交易", allowed: true },
      { rule: "允许对冲", allowed: true },
      { rule: "允许剥头皮", allowed: true },
      { rule: "需要止损", allowed: false },
    ],
    highlights: ["快速出金", "优质客服"],
  },
]

export function PlatformRules() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  const filteredPlatforms = platforms.filter(
    (platform) =>
      platform.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      platform.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            平台规则大全
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            全面对比各大 Prop Firm 的交易规则、分成比例和考核标准
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative mx-auto max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索平台..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-border bg-card py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Platform List */}
        <div className="grid gap-6">
          {filteredPlatforms.map((platform) => (
            <Card
              key={platform.id}
              id={platform.id}
              className="overflow-hidden border-border bg-card"
            >
              <CardHeader className="border-b border-border bg-secondary/30">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
                      {platform.logo}
                    </div>
                    <div>
                      <CardTitle className="flex items-center gap-2 text-2xl">
                        {platform.name}
                        {platform.highlights.map((highlight) => (
                          <Badge key={highlight} variant="secondary" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </CardTitle>
                      <p className="mt-1 text-muted-foreground">{platform.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2 rounded-full">
                    访问官网
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                {/* Key Stats */}
                <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">分成比例</p>
                    <p className="text-2xl font-bold text-foreground">{platform.profitSplit}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">最大账户</p>
                    <p className="text-2xl font-bold text-foreground">{platform.maxAccount}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">每日亏损限制</p>
                    <p className="text-2xl font-bold text-foreground">{platform.dailyLoss}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">最大亏损限制</p>
                    <p className="text-2xl font-bold text-foreground">{platform.maxLoss}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">盈利目标</p>
                    <p className="text-2xl font-bold text-foreground">{platform.profitTarget}</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4">
                    <p className="text-sm text-muted-foreground">交易期限</p>
                    <p className="text-2xl font-bold text-foreground">{platform.tradingPeriod}</p>
                  </div>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  {/* Challenges */}
                  <AccordionItem value="challenges">
                    <AccordionTrigger className="text-lg font-semibold">
                      考核计划
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {platform.challenges.map((challenge) => (
                          <div
                            key={challenge.name}
                            className="rounded-lg border border-border bg-card p-4"
                          >
                            <h4 className="font-semibold text-foreground">{challenge.name}</h4>
                            <div className="mt-2 space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">价格</span>
                                <span className="text-foreground">{challenge.price}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">时限</span>
                                <span className="text-foreground">{challenge.duration}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">目标</span>
                                <span className="text-foreground">{challenge.target}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Instruments */}
                  <AccordionItem value="instruments">
                    <AccordionTrigger className="text-lg font-semibold">
                      可交易品种
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-wrap gap-2">
                        {platform.allowedInstruments.map((instrument) => (
                          <Badge key={instrument} variant="outline" className="text-sm">
                            {instrument}
                          </Badge>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Rules */}
                  <AccordionItem value="rules">
                    <AccordionTrigger className="text-lg font-semibold">
                      交易规则
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {platform.restrictions.map((restriction) => (
                          <div
                            key={restriction.rule}
                            className="flex items-center gap-2 rounded-lg bg-secondary/30 p-3"
                          >
                            {restriction.allowed ? (
                              <Check className="h-5 w-5 text-green-600" />
                            ) : (
                              <X className="h-5 w-5 text-red-500" />
                            )}
                            <span className="text-sm text-foreground">{restriction.rule}</span>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPlatforms.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">未找到匹配的平台</p>
          </div>
        )}
      </div>
    </div>
  )
}
