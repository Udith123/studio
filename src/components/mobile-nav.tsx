"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useUser } from "@/firebase";

export default function MobileNav() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();

  // Hide on auth pages if user is not logged in
  if (!user && !isUserLoading && (pathname === "/" || pathname.startsWith("/signup") || pathname.startsWith("/onboarding"))) {
    return null;
  }

  // Hide nav if user is not authenticated on any page except the login/signup
  if (!user) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-50">
      <div className="flex justify-around items-center h-full">
        {MOBILE_NAV_LINKS.map((link) => {
          const isActive = pathname.startsWith(link.href);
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
