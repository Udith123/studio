"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const pathname = usePathname();

  // Hide on auth pages
  if (pathname.startsWith("/login") || pathname.startsWith("/signup")) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-50">
      <div className="flex justify-around items-center h-full">
        {MOBILE_NAV_LINKS.map((link) => {
          const isActive = (pathname === "/" && link.href === "/") || (pathname.startsWith(link.href) && link.href !== "/");
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full text-muted-foreground transition-colors",
                isActive && "text-accent"
              )}
            >
              <link.icon className="h-6 w-6" />
              <span className="text-xs mt-1">{link.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
