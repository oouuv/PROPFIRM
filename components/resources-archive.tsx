"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  TrendingUp, 
  BarChart3, 
  Wrench,
  Clock,
  ExternalLink,
  Filter,
  Video,
  FileText,
  Download
} from "lucide-react"

type Category = "all" | "tutorials" | "strategies" | "analysis" | "tools"
type ResourceType = "video" | "article" | "download" | "external"

interface Resource {
  id: string
  title: string
  description: string
  category: Exclude<Category, "all">
  type: ResourceType
  difficulty?: "beginner" | "intermediate" | "advanced"
  duration?: string
  date: string
  link: string
  featured?: boolean
}

const resources: Resource[] = [
  // Tutorials
  {
    id: "1",
    title: "Prop Firm 入门完全指南",
    description: "从零开始了解自营交易的核心概念、运作模式和选择标准",
    category: "tutorials",
    type: "article",
    difficulty: "beginner",
    duration: "15分钟阅读",
    date: "2026-04-10",
    link: "#",
    featured: true,
  },
  {
    id: "2",
    title: "如何通过 FTMO 考核",
    description: "详细解析 FTMO 考核规则和通过策略，包含实战案例分析",
    category: "tutorials",
    type: "video",
    difficulty: "intermediate",
    duration: "45分钟",
    date: "2026-04-08",
    link: "#",
    featured: true,
  },
  {
    id: "3",
    title: "风险管理基础教程",
    description: "学习如何合理设置止损止盈，控制仓位和管理交易风险",
    category: "tutorials",
    type: "video",
    difficulty: "beginner",
    duration: "30分钟",
    date: "2026-04-05",
    link: "#",
  },
  {
    id: "4",
    title: "MT4/MT5 平台使用指南",
    description: "掌握 MetaTrader 平台的基本操作和高级功能",
    category: "tutorials",
    type: "article",
    difficulty: "beginner",
    duration: "20分钟阅读",
    date: "2026-03-28",
    link: "#",
  },
  // Strategies
  {
    id: "5",
    title: "日内交易突破策略",
    description: "适合 Prop Firm 考核的低风险日内突破交易方法",
    category: "strategies",
    type: "article",
    difficulty: "intermediate",
    duration: "25分钟阅读",
    date: "2026-04-12",
    link: "#",
    featured: true,
  },
  {
    id: "6",
    title: "供需区域交易法",
    description: "基于机构订单流的供需区域识别和交易策略",
    category: "strategies",
    type: "video",
    difficulty: "advanced",
    duration: "60分钟",
    date: "2026-04-01",
    link: "#",
  },
  {
    id: "7",
    title: "ICT 概念入门",
    description: "内圈交易概念基础：FVG、OB、Liquidity等核心概念解析",
    category: "strategies",
    type: "article",
    difficulty: "advanced",
    duration: "40分钟阅读",
    date: "2026-03-25",
    link: "#",
  },
  {
    id: "8",
    title: "趋势跟踪系统搭建",
    description: "如何构建稳定的趋势跟踪交易系统",
    category: "strategies",
    type: "video",
    difficulty: "intermediate",
    duration: "50分钟",
    date: "2026-03-20",
    link: "#",
  },
  // Analysis
  {
    id: "9",
    title: "每周市场展望",
    description: "本周主要货币对、商品和指数的技术分析和交易机会",
    category: "analysis",
    type: "article",
    date: "2026-04-15",
    link: "#",
    featured: true,
  },
  {
    id: "10",
    title: "美联储利率决议前瞻",
    description: "分析即将到来的利率决议对市场的潜在影响",
    category: "analysis",
    type: "article",
    date: "2026-04-14",
    link: "#",
  },
  {
    id: "11",
    title: "黄金技术分析",
    description: "黄金多时间框架技术分析和关键价位解读",
    category: "analysis",
    type: "video",
    duration: "20分钟",
    date: "2026-04-13",
    link: "#",
  },
  {
    id: "12",
    title: "美元指数周度回顾",
    description: "DXY 本周走势分析和下周展望",
    category: "analysis",
    type: "article",
    date: "2026-04-12",
    link: "#",
  },
  // Tools
  {
    id: "13",
    title: "交易日志模板",
    description: "专业的交易记录模板，帮助追踪和分析交易表现",
    category: "tools",
    type: "download",
    date: "2026-04-10",
    link: "#",
    featured: true,
  },
  {
    id: "14",
    title: "风险计算器",
    description: "在线仓位和风险计算工具，支持多种账户类型",
    category: "tools",
    type: "external",
    date: "2026-04-08",
    link: "#",
  },
  {
    id: "15",
    title: "经济日历插件",
    description: "MT4/MT5 经济日历指标，实时显示重要经济事件",
    category: "tools",
    type: "download",
    date: "2026-04-05",
    link: "#",
  },
  {
    id: "16",
    title: "交易计划制定模板",
    description: "帮助交易者制定系统化交易计划的结构化模板",
    category: "tools",
    type: "download",
    date: "2026-03-30",
    link: "#",
  },
]

const categories = [
  { id: "all" as Category, label: "全部", icon: Filter },
  { id: "tutorials" as Category, label: "交易教程", icon: BookOpen },
  { id: "strategies" as Category, label: "策略分享", icon: TrendingUp },
  { id: "analysis" as Category, label: "市场分析", icon: BarChart3 },
  { id: "tools" as Category, label: "工具推荐", icon: Wrench },
]

const difficultyColors = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-amber-100 text-amber-700",
  advanced: "bg-red-100 text-red-700",
}

const difficultyLabels = {
  beginner: "入门",
  intermediate: "进阶",
  advanced: "高级",
}

const typeIcons = {
  video: Video,
  article: FileText,
  download: Download,
  external: ExternalLink,
}

export function ResourcesArchive() {
  const [activeCategory, setActiveCategory] = useState<Category>("all")

  const filteredResources = resources.filter(
    (resource) => activeCategory === "all" || resource.category === activeCategory
  )

  const featuredResources = resources.filter((r) => r.featured)

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            交易资源归档
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            精选交易教程、策略分享、市场分析和实用工具
          </p>
        </div>

        {/* Featured Resources */}
        <section id="featured" className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-foreground">精选资源</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredResources.map((resource) => {
              const TypeIcon = typeIcons[resource.type]
              return (
                <Card
                  key={resource.id}
                  className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-accent" />
                  <CardContent className="p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <TypeIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {categories.find((c) => c.id === resource.category)?.label}
                      </span>
                    </div>
                    <h3 className="mb-2 line-clamp-2 font-semibold text-foreground group-hover:text-primary">
                      {resource.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                      {resource.description}
                    </p>
                    <div className="flex items-center justify-between">
                      {resource.difficulty && (
                        <Badge className={difficultyColors[resource.difficulty]}>
                          {difficultyLabels[resource.difficulty]}
                        </Badge>
                      )}
                      {resource.duration && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {resource.duration}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                className="gap-2 rounded-full"
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon className="h-4 w-4" />
                {category.label}
              </Button>
            )
          })}
        </div>

        {/* Resource Grid */}
        <div className="grid gap-4">
          {filteredResources.map((resource) => {
            const TypeIcon = typeIcons[resource.type]
            const CategoryIcon = categories.find((c) => c.id === resource.category)?.icon || BookOpen

            return (
              <Card
                key={resource.id}
                id={resource.category}
                className="group border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-md"
              >
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <CategoryIcon className="h-6 w-6 text-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-foreground group-hover:text-primary">
                          {resource.title}
                        </h3>
                        {resource.difficulty && (
                          <Badge className={`text-xs ${difficultyColors[resource.difficulty]}`}>
                            {difficultyLabels[resource.difficulty]}
                          </Badge>
                        )}
                      </div>
                      <p className="line-clamp-1 text-sm text-muted-foreground">
                        {resource.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <TypeIcon className="h-3 w-3" />
                          {resource.type === "video" && "视频"}
                          {resource.type === "article" && "文章"}
                          {resource.type === "download" && "下载"}
                          {resource.type === "external" && "外部链接"}
                        </span>
                        {resource.duration && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {resource.duration}
                          </span>
                        )}
                        <span>{resource.date}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="shrink-0 gap-2">
                    {resource.type === "download" ? "下载" : "查看"}
                    {resource.type === "download" ? (
                      <Download className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredResources.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">该分类暂无资源</p>
          </div>
        )}
      </div>
    </div>
  )
}
