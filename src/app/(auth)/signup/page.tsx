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
import { Label } from "@/components/ui/label";
import { CircleUser, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/dashboard");
    };

  return (
    <Card className="w-full max-w-sm border-border/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-headline">Create Account</CardTitle>
        <CardDescription>Join the Skiller arena</CardDescription>
      </CardHeader>
      <form onSubmit={handleSignup}>
        <CardContent className="grid gap-6 pt-2">
           <div className="relative">
            <CircleUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="name" type="text" placeholder="Full Name" className="pl-10" required />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translatey-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="email" type="email" placeholder="Email" className="pl-10" required />
          </div>
          <div className="relative">
             <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="password" type="password" placeholder="Password" className="pl-10" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full font-bold" type="submit">Create Account</Button>
           <p className="text-xs text-center text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline underline-offset-2 text-primary hover:text-accent">
                Login
            </Link>
        </p>
        </CardFooter>
      </form>
    </Card>
  );
}
