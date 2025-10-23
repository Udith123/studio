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
import { CircleUser, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/firebase";
import { initiateEmailSignUp, initiateGoogleSignIn } from "@/firebase/non-blocking-login";
import React from "react";
import { useToast } from "@/hooks/use-toast";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
        </svg>
    )
}

export default function SignupPage() {
    const router = useRouter();
    const auth = useAuth();
    const { toast } = useToast();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem("name") as HTMLInputElement).value;
        const email = (form.elements.namedItem("email") as HTMLInputElement).value;
        const password = (form.elements.namedItem("password") as HTMLInputElement).value;
        
        if (auth) {
          try {
            // We use await here to catch potential errors during creation
            await initiateEmailSignUp(auth, name, email, password);
            toast({
              title: "Success!",
              description: "Your account has been created. Please log in.",
            });
            router.push("/");
          } catch (error: any) {
             toast({
                variant: "destructive",
                title: "Uh oh! Something went wrong.",
                description: error.message || "Could not create account.",
            });
          }
        }
    };

    const handleGoogleSignIn = () => {
        if (auth) {
          initiateGoogleSignIn(auth);
          router.push("/dashboard");
        }
    }

  return (
    <Card className="w-full max-w-sm border-border/20 bg-card/80 backdrop-blur-sm">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-headline">Create Account</CardTitle>
        <CardDescription>Join the Skiller arena</CardDescription>
      </CardHeader>
        <CardContent className="grid gap-6 pt-2">
            <Button variant="outline" onClick={handleGoogleSignIn}>
                <GoogleIcon className="mr-2 h-4 w-4" />
                Sign up with Google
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
          <form onSubmit={handleSignup} className="grid gap-6">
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
          <Button className="w-full font-bold" type="submit">Create Account</Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
           <p className="text-xs text-center text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline underline-offset-2 text-primary hover:text-accent">
                Login
            </Link>
        </p>
        </CardFooter>
    </Card>
  );
}
