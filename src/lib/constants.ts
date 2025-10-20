import { Home, Compass, Trophy, Wallet, User, Swords } from "lucide-react";

export const NAV_LINKS = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Explore Battles", href: "/battles", icon: Compass },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Wallet", href: "/wallet", icon: Wallet },
];

export const MOBILE_NAV_LINKS = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Battles", href: "/battles", icon: Swords },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Wallet", href: "/wallet", icon: Wallet },
  { name: "Profile", href: "/profile", icon: User },
]

export const ADMIN_NAV_LINKS = [
    { name: "Dashboard", href: "/admin" },
    { name: "Create Battle", href: "/admin/create-battle" },
]
