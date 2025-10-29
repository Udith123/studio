"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { cn, calculateProfileCompletion } from "@/lib/utils";
import Logo from "./logo";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, LogOut, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { signOut } from "firebase/auth";
import { doc } from 'firebase/firestore';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

export default function Header() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile } = useDoc(userDocRef);

  const profileCompletion = userProfile ? calculateProfileCompletion(userProfile) : 0;

  const handleLogout = () => {
    if (auth) {
      signOut(auth).then(() => {
        router.push('/');
      });
    }
  }

  const isAuthenticated = !isUserLoading && !!user;
  const navLinks = NAV_LINKS;

  // Hide nav links on auth pages, but show the header
  const hideNav = pathname === "/" || pathname.startsWith("/signup") || pathname.startsWith("/onboarding");

  const showCompletionBanner = isAuthenticated && userProfile && profileCompletion < 100;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Logo />
          {!hideNav && (
            <nav className="hidden md:flex items-center space-x-6 ml-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors hover:text-primary",
                    pathname === link.href ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {link.name}
                  {pathname === link.href && (
                      <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex flex-1 items-center justify-end space-x-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                      {user.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />}
                      <AvatarFallback>{user.displayName?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/wallet">Wallet</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/admin">Admin</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              !isUserLoading && (
                <div className="hidden md:flex items-center space-x-2">
                  <Button asChild variant="ghost">
                    <Link href="/">Login</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Register</Link>
                  </Button>
                </div>
              )
            )}
            
            <div className="md:hidden">
              <Sheet>
                  <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                          <Menu className="h-6 w-6" />
                      </Button>
                  </SheetTrigger>
                  <SheetContent side="right">
                      <nav className="grid gap-6 text-lg font-medium mt-8">
                          <Logo />
                          {navLinks.map((link) => (
                              <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground">
                                  {link.name}
                              </Link>
                          ))}
                      </nav>
                  </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      {showCompletionBanner && (
        <Alert className="container mx-auto my-4 max-w-4xl border-accent">
            <AlertCircle className="h-4 w-4 text-accent" />
            <div className="flex items-center justify-between">
                <div>
                    <AlertTitle className="font-bold">Complete Your Profile!</AlertTitle>
                    <AlertDescription>
                        You're almost there. Finish your profile to get the full Skiller experience.
                    </AlertDescription>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-32">
                        <Progress value={profileCompletion} className="h-2" />
                        <p className="text-xs text-right text-muted-foreground mt-1">{profileCompletion}% complete</p>
                    </div>
                    <Button asChild size="sm">
                        <Link href="/onboarding">
                            Continue <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </Button>
                </div>
            </div>
        </Alert>
      )}
    </>
  );
}
