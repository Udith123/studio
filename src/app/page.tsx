
'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { initiateEmailSignIn, initiateGoogleSignIn, initiateEmailSignUp } from "@/firebase/non-blocking-login";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CircleUser, Lock, Mail, Compass, Trophy, FileText, ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import BattleCard from "@/components/battle-card";
import { getBattles, getCategories } from "@/lib/mock-data";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileNav from "@/components/mobile-nav";
import WelcomeLayout from "./welcome-layout";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
        </svg>
    )
}

function WelcomePageContent() {
  const auth = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const trendingBattles = getBattles({ sortBy: 'Prize Pool' });
 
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
    <WelcomeLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">India's #1 Skill Battle Arena</h1>
                <p className="text-muted-foreground text-lg">Compete in skill-based battles, win cash prizes, and earn respect from the community.</p>
                <div className="space-y-4 pt-4">
                    <Button size="lg" className="w-full sm:w-auto" onClick={() => setIsSigningUp(true)}>Register Now</Button>
                    <p className="text-sm text-muted-foreground">Or sign up with</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={handleGoogleSignIn}><GoogleIcon /></Button>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <Link href="/battles" className="group">
                    <Card className="overflow-hidden relative aspect-[4/5]">
                         <Image src="https://images.unsplash.com/photo-1636811714614-b2738deac0eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxhYnN0cmFjdCUyMGRlc2lnbnxlbnwwfHx8fDE3NjA5NTY2Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Design Battles" fill className="object-cover group-hover:scale-105 transition-transform" data-ai-hint="abstract design" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
                         <CardContent className="absolute bottom-0 p-4 text-white">
                             <h3 className="font-bold font-headline">Design</h3>
                             <p className="text-xs flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"/> 1,200 online
                             </p>
                         </CardContent>
                    </Card>
                </Link>
                 <Link href="/battles" className="group">
                    <Card className="overflow-hidden relative aspect-[4/5]">
                         <Image src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxtdXNpYyUyMGNvbmNlcnR8ZW58MHx8fHwxNzYwOTc1MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Music Battles" fill className="object-cover group-hover:scale-105 transition-transform" data-ai-hint="music concert" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
                         <CardContent className="absolute bottom-0 p-4 text-white">
                             <h3 className="font-bold font-headline">Music</h3>
                              <p className="text-xs flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"/> 850 online
                             </p>
                         </CardContent>
                    </Card>
                </Link>
            </div>
        </div>

        {/* Login/Signup Modal/Section */}
        {!isSigningUp ? (
          <div className="max-w-md mx-auto bg-card p-8 rounded-lg shadow-2xl mb-12" id="login">
            <h2 className="text-2xl font-bold font-headline text-center mb-4">Welcome Back!</h2>
             <form onSubmit={handleLogin} className="grid gap-4">
                <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="email" type="email" placeholder="Email" className="pl-10" required />
                </div>
                <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="password" type="password" placeholder="Password" className="pl-10" required />
                </div>
                <Button className="w-full font-bold" type="submit">Login</Button>
                 {error && (
                  <p className="text-sm text-white text-center">{error}</p>
                )}
                <p className="text-xs text-center text-muted-foreground">Don't have an account? <button type="button" onClick={() => setIsSigningUp(true)} className="text-primary hover:underline">Sign up</button></p>
            </form>
          </div>
        ) : (
             <div className="max-w-md mx-auto bg-card p-8 rounded-lg shadow-2xl mb-12" id="signup">
                <h2 className="text-2xl font-bold font-headline text-center mb-4">Create Your Account</h2>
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
                     {error && (
                        <p className="text-sm text-white text-center">{error}</p>
                    )}
                    <p className="text-xs text-center text-muted-foreground">Already have an account? <button type="button" onClick={() => setIsSigningUp(false)} className="text-primary hover:underline">Log in</button></p>
                </form>
            </div>
        )}

        {/* Trending Battles Section */}
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold font-headline">Trending Battles</h2>
                <Button variant="ghost" asChild>
                    <Link href="/battles">View All <ChevronRight className="w-4 h-4 ml-1"/></Link>
                </Button>
            </div>
             <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                 className="w-full"
            >
                <CarouselContent>
                    {trendingBattles.map((battle) => (
                    <CarouselItem key={battle.id} className="basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                        <BattleCard battle={battle} />
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4"/>
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4"/>
            </Carousel>
        </div>
      </div>
    </WelcomeLayout>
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

  // If user is loaded, show the appropriate page, otherwise, show nothing to avoid flash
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

  // If user is logged in, show the full app layout, the useEffect will handle redirection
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
