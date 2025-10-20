
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CircleUser, Lock } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";
import { useRouter } from "next/navigation";
import { useAuth, useUser } from "@/firebase";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import React, { useEffect } from "react";

export default function WelcomePage() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    if (auth) {
      initiateEmailSignIn(auth, email, password);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-background">
      <div className="w-full max-w-6xl">
        <Card className="grid md:grid-cols-2 overflow-hidden border-border/20 bg-card/80 backdrop-blur-sm">
          {/* Left Side: Login Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <Logo className="text-white" />
            </div>
            <div className="flex justify-center mb-6">
                 <CircleUser className="w-24 h-24 text-primary" />
            </div>
            <form onSubmit={handleLogin}>
              <CardContent className="grid gap-6 p-0">
                <div className="relative">
                  <CircleUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="Email" className="pl-10" required />
                </div>
                <div className="relative">
                   <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="Password" className="pl-10" required />
                </div>
                <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                        <Checkbox id="remember-me" />
                        <Label htmlFor="remember-me" className="text-muted-foreground">Remember me</Label>
                    </div>
                    <Link href="#" className="underline underline-offset-2 text-muted-foreground hover:text-primary">
                        Forgot your password?
                    </Link>
                </div>
              </CardContent>
              <CardFooter className="p-0 pt-6">
                <Button className="w-full font-bold" type="submit">Login</Button>
              </CardFooter>
            </form>
          </div>

          {/* Right Side: Welcome Message */}
          <div className="relative hidden md:flex flex-col items-start justify-center p-12 bg-gradient-to-br from-purple-900 via-background to-blue-900">
             <div 
                className="absolute inset-0 h-full w-full bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0.2))]"
                data-ai-hint="abstract background"
            ></div>
             <div 
                className="absolute inset-0 h-full w-full bg-[radial-gradient(ellipse_at_center,rgba(110,60,240,0.4),transparent_60%)]"
                data-ai-hint="abstract glow"
            ></div>

            <div className="relative z-10">
                <h1 className="text-6xl font-extrabold text-white font-headline">Welcome.</h1>
                <p className="mt-4 text-white/70 max-w-sm">
                    Join the arena, showcase your skills, and compete for real rewards. Your journey starts now.
                </p>
                <p className="text-sm mt-8 text-white/70">
                    Not a member?{" "}
                    <Link href="/signup" className="underline underline-offset-2 font-bold text-accent hover:text-white">
                        Sign up now
                    </Link>
                </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
