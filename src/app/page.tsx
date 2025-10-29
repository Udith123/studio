
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CircleUser, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useUser, useFirestore, useMemoFirebase, useDoc } from "@/firebase";
import { initiateEmailSignIn, initiateGoogleSignIn } from "@/firebase/non-blocking-login";
import React, { useEffect } from "react";
import { doc } from "firebase/firestore";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
        </svg>
    )
}

function WelcomePageContent() {
  const router = useRouter();
  const auth = useAuth();
 
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    if (auth) {
      initiateEmailSignIn(auth, email, password);
    }
  };

  const handleGoogleSignIn = () => {
    if (auth) {
      initiateGoogleSignIn(auth);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 bg-background">
      <div className="w-full max-w-6xl">
        <Card className="grid md:grid-cols-2 overflow-hidden border-border/20 bg-card/80 backdrop-blur-sm">
          {/* Left Side: Login Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            
            <div className="mb-6 space-y-4">
                <CardTitle className="text-3xl font-headline">Welcome to Skiller</CardTitle>
                <CardDescription>Login or create an account to start.</CardDescription>
            </div>
            
            <div className="grid gap-6">
                 <Button variant="outline" onClick={handleGoogleSignIn}>
                    <GoogleIcon className="mr-2 h-4 w-4" />
                    Sign in with Google
                </Button>
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">
                        Or continue with
                        </span>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="grid gap-6">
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
                    <Button className="w-full font-bold" type="submit">Login</Button>
                </form>
            </div>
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

function AuthRedirector() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isUserDocLoading } = useDoc(userDocRef);

  useEffect(() => {
    if (isUserLoading || isUserDocLoading) {
      // Still waiting for auth or user data to load
      return;
    }

    if (user && userProfile) {
      if (userProfile.onboardingCompleted === false) {
        router.push('/onboarding');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, userProfile, isUserLoading, isUserDocLoading, router]);

  // Render a loader while we determine where to redirect
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
}


export default function WelcomePage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
     return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (user) {
    // User is logged in, let the redirector handle the logic
    return <AuthRedirector />;
  }

  // No user, show the login/signup page
  return <WelcomePageContent />;
}
