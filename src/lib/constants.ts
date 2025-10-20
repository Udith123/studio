import { Home, Compass, Trophy, Wallet, User, Swords, LayoutDashboard } from "lucide-react";

export const NAV_LINKS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Explore Battles", href: "/battles", icon: Compass },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Wallet", href: "/wallet", icon: Wallet },
];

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
