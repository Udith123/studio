"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import Logo from "./logo";
import { NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        router.push('/');
      });
    }
  }

  const isAuthenticated = !isUserLoading && !!user;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <Logo />
        <nav className="hidden md:flex flex-1 items-center justify-center gap-4">
          {NAV_LINKS.map(link => (
            <Button key={link.name} variant={pathname.startsWith(link.href) ? "secondary" : "ghost"} asChild>
                <Link href={link.href}>{link.name}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {isAuthenticated ? (
            <Button onClick={handleLogout} variant="outline" className="shadow-[0_0_10px_theme(colors.primary)] hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow">Logout</Button>
          ) : (
            !isUserLoading && (
              <>
                <Button asChild variant="ghost">
                  <Link href="/">Login</Link>
                </Button>
                <Button asChild className="shadow-[0_0_10px_theme(colors.primary)] hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow">
                  <Link href="/signup">Register</Link>
                </Button>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
