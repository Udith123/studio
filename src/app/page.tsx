
'use client';

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { initiateEmailSignIn, initiateGoogleSignIn, initiateEmailSignUp } from "@/firebase/non-blocking-login";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CircleUser, Lock, Mail } from "lucide-react";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileNav from "@/components/mobile-nav";
import { useToast } from "@/hooks/use-toast";
import DashboardPage from "./dashboard/page";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
        </svg>
    )
}


function LoginPage() {
  const auth = useAuth();
  const { toast } = useToast();
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    if (auth) {
      try {
        await initiateEmailSignIn(auth, email, password);
        toast({
          title: "Login Successful",
          description: "Welcome back!",
        });
      } catch (error: any) {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error.message || "An unexpected error occurred.",
        });
      }
    }
  };

  const handleGoogleSignIn = () => {
    if (auth) {
      initiateGoogleSignIn(auth);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
        <Card className="w-full max-w-sm">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
                <CardDescription>Login to continue your skill journey</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="grid gap-4">
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="email" type="email" placeholder="Email" className="pl-10" required />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input id="password" type="password" placeholder="Password" className="pl-10" required />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="remember" />
                            <Label htmlFor="remember">Remember me</Label>
                        </div>
                        <Link href="#" className="text-sm text-primary hover:underline">Forgot password?</Link>
                    </div>
                    <Button className="w-full font-bold" type="submit">Login</Button>
                </form>
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                    </div>
                </div>
                <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                    <GoogleIcon className="mr-2 h-5 w-5" />
                    Login with Google
                </Button>
                 <div className="mt-4 text-center text-sm">
                    Don't have an account?{" "}
                    <Link href="/onboarding" className="underline text-primary">
                        Sign up
                    </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}


function SignupPage() {
  const auth = useAuth();
  const { toast } = useToast();
  
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement).value;

    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: "Passwords do not match.",
      });
      return;
    }

    if (auth) {
      try {
        await initiateEmailSignUp(auth, name, email, password);
        toast({
          title: "Account Created!",
          description: "Please log in to continue.",
        });
        // In a real app you might automatically log them in and redirect
      } catch (error: any) {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: error.message || "Could not create account.",
        });
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
        <Card className="w-full max-w-sm">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-headline">Create an Account</CardTitle>
                <CardDescription>Join the skill arena and start competing.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSignup} className="grid gap-4">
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
                 <div className="mt-4 text-center text-sm">
                    Already have an account?{" "}
                    <Link href="/" className="underline text-primary">
                        Login
                    </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}


export default function WelcomePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [isSignup, setIsSignup] = React.useState(false);


  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<{onboardingCompleted: boolean}>(userDocRef);

  useEffect(() => {
    // This logic is now simpler: if logged in and profile exists, decide where to go.
    // The "page" component handles what to show when not logged in.
    if (!isUserLoading && !isProfileLoading && user && userProfile) {
        if (!userProfile.onboardingCompleted) {
            router.push('/onboarding');
        } else {
            router.push('/dashboard');
        }
    }
  }, [user, userProfile, isUserLoading, isProfileLoading, router]);

  const isLoading = isUserLoading || (user && isProfileLoading);

  // If we are determining auth state or profile state, show a loading indicator.
  if (isLoading) {
     return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If user is logged in, useEffect will redirect them.
  // We can show a loading indicator or just the dashboard layout which has its own loader.
  if (user) {
    return (
        <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
                </div>
            </main>
            <Footer />
            <MobileNav />
        </div>
    );
  }

  // If no user is logged in, show the appropriate form.
  // The logic for which form to show is now handled inside this component.
  // We determine this based on whether the URL contains a specific hash or state.
  // For simplicity, we can use a state toggle for now.
  
  // Note: A more robust solution for routing between login/signup on the same page
  // would involve using the router and potentially query params or hash fragments,
  // but for this implementation, a simple state toggle suffices.
  
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  
  if (currentPath.includes('signup')) { // A simple way to check, can be improved.
    return <SignupPage />;
  }

  return <LoginPage />;
}
