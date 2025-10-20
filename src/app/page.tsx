"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CircleUser, Lock, Menu, Play, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">
    {children}
  </Link>
);

export default function WelcomePage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/home");
    };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center">
              <Play className="h-5 w-5 fill-primary text-primary" />
              <div className="h-2 w-2 rounded-full bg-primary ml-[-4px]" />
            </div>
            <span className="text-lg font-semibold tracking-wider">TEMPLATE DSGN</span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <NavLink href="#">ABOUT</NavLink>
            <NavLink href="#">DOWNLOAD</NavLink>
            <NavLink href="#">PRICING</NavLink>
            <NavLink href="#">FEATURES</NavLink>
            <NavLink href="#">CONTACT</NavLink>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="hidden md:inline-flex rounded-full border-accent/50 hover:bg-accent hover:text-accent-foreground">SIGN IN</Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <div className="container mx-auto flex h-full flex-1 items-center justify-center p-4 md:p-6">
          <div className="relative w-full max-w-6xl overflow-hidden rounded-2xl bg-card shadow-2xl">
            <div 
              className="absolute -right-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 opacity-20 blur-3xl" 
              data-ai-hint="abstract gradient"
            />
            <div 
              className="absolute -bottom-1/4 -left-1/4 h-1/2 w-1/2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 opacity-20 blur-3xl"
              data-ai-hint="abstract gradient"
            />

            <div className="relative grid md:grid-cols-2">
              {/* Left Side: Login Form */}
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-8">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                    <Users className="h-12 w-12 text-primary" />
                  </div>

                  <form onSubmit={handleLogin} className="w-full space-y-6">
                    <div className="relative">
                       <CircleUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                       <Input id="username" placeholder="USERNAME" className="pl-10" required />
                    </div>
                     <div className="relative">
                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                       <Input id="password" type="password" placeholder="PASSWORD" className="pl-10" required />
                    </div>
                    <Button type="submit" size="lg" className="w-full font-bold bg-[#FF2D88] hover:bg-[#E02877] text-white">LOGIN</Button>
                  </form>

                  <div className="flex w-full items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Checkbox id="remember-me" className="border-pink-500 data-[state=checked]:bg-pink-500" />
                      <Label htmlFor="remember-me" className="text-muted-foreground">Remember me</Label>
                    </div>
                    <Link href="#" className="text-muted-foreground hover:text-primary">
                      Forgot your password?
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Side: Welcome Message */}
              <div className="hidden items-center justify-center border-l border-border/10 p-8 text-center md:flex md:flex-col">
                 <div className="relative">
                    <div 
                        className="absolute inset-0 h-full w-full transform-gpu bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 opacity-30 blur-3xl"
                        data-ai-hint="abstract gradient"
                    ></div>
                    <div className="relative">
                        <h1 className="text-7xl font-bold tracking-tighter text-white">Welcome.</h1>
                        <p className="mx-auto mt-4 max-w-xs text-muted-foreground">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
                        </p>
                    </div>
                 </div>

                <div className="mt-8 text-sm">
                  <p className="text-muted-foreground">
                    Not a member?{' '}
                    <Link href="/signup" className="font-semibold text-white hover:underline">
                      Sign up now
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}