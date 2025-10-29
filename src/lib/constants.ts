
import { Home, Compass, Trophy, Wallet, User, Swords, LayoutDashboard, Gift, Users, Star, MessageSquare, Globe, LifeBuoy, Info, Download, HelpCircle, Phone } from "lucide-react";

export const NAV_LINKS = [
  { name: "About Us", href: "/about", icon: Info },
  { name: "Download", href: "/download", icon: Download },
  { name: "FAQ", href: "/docs", icon: HelpCircle },
  { name: "Contact Us", href: "/contact", icon: Phone },
];

export const SIDEBAR_LINKS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Promotions", href: "/promotions", icon: Gift },
  { name: "Affiliate", href: "/affiliate", icon: Users },
  { name: "VIP Club", href: "/vip-club", icon: Star },
  { name: "Blog", href: "/blog", icon: MessageSquare },
  { name: "Forum", href: "/forum", icon: Users },
  { name: "Sponsorships", href: "/sponsorships", icon: Trophy },
  { name: "Live Support", href: "/support", icon: LifeBuoy },
]


export const MOBILE_NAV_LINKS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Battles", href: "/battles", icon: Swords },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Wallet", href: "/wallet", icon: Wallet },
  { name: "Profile", href: "/profile", icon: User },
]

export const ADMIN_NAV_LINKS = [
    { name: "Dashboard", href: "/admin" },
    { name: "Create Battle", href: "/admin/create-battle" },
]
