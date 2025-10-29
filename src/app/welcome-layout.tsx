import Link from "next/link";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Home, Compass, Trophy, Wallet, User, Info, Download, Phone, Book } from "lucide-react";
import { LOGGED_OUT_NAV_LINKS } from "@/lib/constants";

export default function WelcomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card lg:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-[60px] items-center border-b px-6">
            <Logo />
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-4 text-sm font-medium">
              {LOGGED_OUT_NAV_LINKS.map(link => (
                 <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                    <link.icon className="h-4 w-4" />
                    {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-card px-6 sticky top-0 z-30">
            <div className="lg:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0"
                        >
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <nav className="grid gap-6 text-lg font-medium">
                        <Logo />
                        {LOGGED_OUT_NAV_LINKS.map(link => (
                            <Link key={link.name} href={link.href} className="text-muted-foreground hover:text-foreground">
                                {link.name}
                            </Link>
                        ))}
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
          
          <div className="w-full flex-1">
            {/* Can add a search bar here if needed */}
          </div>
           <Button asChild variant="secondary">
              <Link href="#login">
                Login
              </Link>
            </Button>
            <Button asChild>
              <Link href="#signup">
                Register
              </Link>
            </Button>
        </header>
        <main className="flex flex-1 flex-col gap-4 bg-muted/40">
            {children}
        </main>
      </div>
    </div>
  );
}
