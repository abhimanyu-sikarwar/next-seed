import {
  Home,
  Newspaper,
  Search,
  BarChart3,
  Map,
  Users,
  Briefcase,
  UserCheck,
  TrendingUp,
  DollarSign,
  Bitcoin,
  Calendar,
  TestTube,
  Tag,
  Settings,
  type LucideIcon,
} from "lucide-react"

// Navigation types
export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  isActive?: boolean
  items?: {
    title: string
    url: string
  }[]
}

// Breadcrumb-safe navigation item (without icon)
export interface BreadcrumbNavItem {
  title: string
  url: string
  items?: {
    title: string
    url: string
  }[]
}

export interface NavigationData {
  navMain: NavItem[]
  navSecondary: NavItem[]
}

// Navigation configuration
export const navigationConfig: NavigationData = {
  navMain: [
    {
      title: "Home",
      url: "/dashboard",
      icon: Home,
      isActive: true,
    },
    {
      title: "News",
      url: "/dashboard/news",
      icon: Newspaper,
      items: [
        {
          title: "Market News",
          url: "/dashboard/news/market",
        },
        {
          title: "Stocks News",
          url: "/dashboard/news/stocks",
        },
        {
          title: "ETF News",
          url: "/dashboard/news/etf",
        },
        {
          title: "Crypto News",
          url: "/dashboard/news/crypto",
        },
      ],
    },
    {
      title: "Screener",
      url: "/dashboard/screener",
      icon: Search,
    },
    {
      title: "Charts",
      url: "/dashboard/charts",
      icon: BarChart3,
    },
    {
      title: "Maps",
      url: "/dashboard/maps",
      icon: Map,
      items: [
        {
          title: "S&P 500",
          url: "/dashboard/maps/sp500",
        },
        {
          title: "Dow Jones 30",
          url: "/dashboard/maps/dow30",
        },
        {
          title: "Nasdaq 100",
          url: "/dashboard/maps/nasdaq100",
        },
        {
          title: "Russell 2000",
          url: "/dashboard/maps/russell2000",
        },
        {
          title: "All Stocks",
          url: "/dashboard/maps/all-stocks",
        },
        {
          title: "World",
          url: "/dashboard/maps/world",
        },
        {
          title: "ETFs",
          url: "/dashboard/maps/etfs",
        },
        {
          title: "Crypto",
          url: "/dashboard/maps/crypto",
        },
        {
          title: "Futures",
          url: "/dashboard/maps/futures",
        },
      ],
    },
    {
      title: "Groups",
      url: "/dashboard/groups",
      icon: Users,
      items: [
        {
          title: "Overview",
          url: "/dashboard/groups/overview",
        },
        {
          title: "Valuation",
          url: "/dashboard/groups/valuation",
        },
        {
          title: "Performance",
          url: "/dashboard/groups/performance",
        },
        {
          title: "Custom",
          url: "/dashboard/groups/custom",
        },
        {
          title: "Bar Chart",
          url: "/dashboard/groups/bar-chart",
        },
        {
          title: "Spectrum",
          url: "/dashboard/groups/spectrum",
        },
        {
          title: "Charts",
          url: "/dashboard/groups/charts",
        },
      ],
    },
    {
      title: "Portfolio",
      url: "/dashboard/portfolio",
      icon: Briefcase,
    },
    {
      title: "Insider",
      url: "/dashboard/insider",
      icon: UserCheck,
      items: [
        {
          title: "Insiders",
          url: "/dashboard/insider/insiders",
        },
        {
          title: "Managers",
          url: "/dashboard/insider/managers",
        },
        {
          title: "Funds",
          url: "/dashboard/insider/funds",
        },
      ],
    },
    {
      title: "Futures",
      url: "/dashboard/futures",
      icon: TrendingUp,
      items: [
        {
          title: "All",
          url: "/dashboard/futures/all",
        },
        {
          title: "Indices",
          url: "/dashboard/futures/indices",
        },
        {
          title: "Energy",
          url: "/dashboard/futures/energy",
        },
        {
          title: "Bonds",
          url: "/dashboard/futures/bonds",
        },
        {
          title: "Softs",
          url: "/dashboard/futures/softs",
        },
        {
          title: "Metals",
          url: "/dashboard/futures/metals",
        },
        {
          title: "Meats",
          url: "/dashboard/futures/meats",
        },
        {
          title: "Grains",
          url: "/dashboard/futures/grains",
        },
        {
          title: "Currencies",
          url: "/dashboard/futures/currencies",
        },
      ],
    },
    {
      title: "Forex",
      url: "/dashboard/forex",
      icon: DollarSign,
    },
    {
      title: "Crypto",
      url: "/dashboard/crypto",
      icon: Bitcoin,
      items: [
        {
          title: "USD",
          url: "/dashboard/crypto/usd",
        },
        {
          title: "USDT",
          url: "/dashboard/crypto/usdt",
        },
        {
          title: "EUR",
          url: "/dashboard/crypto/eur",
        },
        {
          title: "BTC",
          url: "/dashboard/crypto/btc",
        },
        {
          title: "5M",
          url: "/dashboard/crypto/5m",
        },
      ],
    },
    {
      title: "Calendar",
      url: "/dashboard/calendar",
      icon: Calendar,
      items: [
        {
          title: "Economic",
          url: "/dashboard/calendar/economic",
        },
        {
          title: "Earnings",
          url: "/dashboard/calendar/earnings",
        },
        {
          title: "Dividends",
          url: "/dashboard/calendar/dividends",
        },
      ],
    },
    {
      title: "Backtests",
      url: "/dashboard/backtests",
      icon: TestTube,
    },
    {
      title: "Pricing",
      url: "/dashboard/pricing",
      icon: Tag,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
    },
  ],
}
