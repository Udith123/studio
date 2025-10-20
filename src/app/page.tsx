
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
import { CircleUser, Lock } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-background to-blue-900">
       <div 
        className="absolute inset-0 h-full w-full bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"
        data-ai-hint="abstract background"
        ></div>
      <div className="relative z-10 flex flex-col items-center text-center">
        <Logo className="text-white text-5xl mb-4" />
        <h1 className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground text-balance">
          Welcome to Skiller
        </h1>
        <p className="mt-4 max-w-[600px] mx-auto text-primary-foreground/80 md:text-xl">
          India’s first skill battle arena where creativity and talent are rewarded.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="font-bold">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-bold">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
