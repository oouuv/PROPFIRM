import Link from "next/link"

const footerLinks = {
  平台: [
    { label: "FTMO", href: "/rules#ftmo" },
    { label: "The Funded Trader", href: "/rules#tft" },
    { label: "MyForexFunds", href: "/rules#mff" },
    { label: "True Forex Funds", href: "/rules#tff" },
  ],
  资源: [
    { label: "交易教程", href: "/resources#tutorials" },
    { label: "策略分享", href: "/resources#strategies" },
    { label: "市场分析", href: "/resources#analysis" },
    { label: "工具推荐", href: "/resources#tools" },
  ],
  关于: [
    { label: "关于我们", href: "#" },
    { label: "联系我们", href: "#" },
    { label: "隐私政策", href: "#" },
    { label: "使用条款", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
                <span className="text-sm font-bold text-primary-foreground">P</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-foreground">PropHub</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              专业的自营交易平台导航与资源中心，
              帮助交易者找到最适合的平台。
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 PropHub. 保留所有权利。
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Twitter
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Discord
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Telegram
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
