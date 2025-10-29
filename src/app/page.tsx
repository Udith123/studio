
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
import { CircleUser, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { initiateEmailSignIn, initiateGoogleSignIn, initiateEmailSignUp } from "@/firebase/non-blocking-login";
import React, { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { doc } from "firebase/firestore";
import { useDoc } from "@/firebase/firestore/use-doc";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
        </svg>
    )
}

function WelcomePageContent() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  const [isSigningUp, setIsSigningUp] = useState(false);
 
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    if (auth) {
      try {
        await initiateEmailSignIn(auth, email, password);
      } catch (error: any) {
        setError(error.message || "An unexpected error occurred.");
      }
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement).value;

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (auth) {
      try {
        await initiateEmailSignUp(auth, name, email, password);
        // On success, the useUser hook will redirect to /onboarding or /dashboard
      } catch (error: any) {
        setError(error.message || "Could not create account.");
      }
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
          {/* Left Side: Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            
            <div className="mb-6 space-y-4">
                <CardTitle className="text-3xl font-headline">
                  {isSigningUp ? "Create an Account" : "Welcome to Skiller"}
                </CardTitle>
                <CardDescription>
                  {isSigningUp ? "Join the Skiller arena to compete." : "Login or create an account to start."}
                </CardDescription>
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

                {isSigningUp ? (
                  // Signup Form
                   <form onSubmit={handleSignup} className="grid gap-6">
                      <div className="relative">
                        <CircleUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="name" type="text" placeholder="Full Name" className="pl-10" required />
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="email" type="email" placeholder="Email" className="pl-10" required />
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="password" type="password" placeholder="Password" className="pl-10" required />
                      </div>
                       <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="confirmPassword" type="password" placeholder="Confirm Password" className="pl-10" required />
                      </div>
                      <Button className="w-full font-bold" type="submit">Create Account</Button>
                  </form>
                ) : (
                  // Login Form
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
                )}

                 {error && (
                  <p className="text-sm text-white text-center">{error}</p>
                )}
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
                    {isSigningUp ? "Already a member? " : "Not a member? "}
                    <button onClick={() => { setIsSigningUp(!isSigningUp); setError(null); }} className="underline underline-offset-2 font-bold text-accent hover:text-white">
                        {isSigningUp ? "Log in" : "Sign up now"}
                    </button>
                </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}


export default function WelcomePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<{onboardingCompleted: boolean}>(userDocRef);

  useEffect(() => {
    if (isUserLoading || isProfileLoading) {
      return; // Wait for user and profile to load
    }

    if (user) {
      if (userProfile && !userProfile.onboardingCompleted) {
        router.push('/onboarding');
      } else if (userProfile && userProfile.onboardingCompleted) {
        router.push('/dashboard');
      }
      // If userProfile is not available yet, the hook will re-run when it loads
    }
  }, [user, userProfile, isUserLoading, isProfileLoading, router]);

  const isLoading = isUserLoading || (user && isProfileLoading);

  if (isLoading) {
     return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // No user, and not loading, show the login page
  if (!user) {
    return <WelcomePageContent />;
  }

  // Fallback loading while redirecting
  return (
    <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
}
