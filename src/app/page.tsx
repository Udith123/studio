

'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCategories, getBattles } from "@/lib/mock-data";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useAuth } from "@/firebase";
import { initiateGoogleSignIn } from "@/firebase/non-blocking-login";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...props}>
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12
        s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24
        s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657
        C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36
        c-5.216,0,-9.559-3.463-11.186-8.192l-6.571,4.819C9.656,39.663,16.318,44,24,44z"></path>
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571
        c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
  )
}

export default function WelcomePage() {
  const categories = getCategories();
  const battles = getBattles();
  const auth = useAuth();


  return (
    <div className="w-full">
      {/* Main Hero Section */}
      <section className="w-full py-16 md:py-24 flex items-center justify-center">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-green-300">
              Your Skill, Your Fortune
            </h1>
            <p className="mt-6 text-lg max-w-xl text-muted-foreground">
              Join the ultimate skill-based gaming arena. Compete in challenges, win big, and prove you're the best.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
              <Button size="lg" className="w-full sm:w-auto text-lg font-bold shadow-[0_0_20px_theme(colors.primary)] hover:shadow-[0_0_30px_theme(colors.primary)] transition-shadow" asChild>
                <Link href="/signup">Register</Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => auth && initiateGoogleSignIn(auth)}>
                <GoogleIcon className="mr-2 h-5 w-5" />
                Sign in with Google
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1 row-span-2">
                    <div className="relative h-full w-full aspect-[2/3] rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all group">
                        <Image src="https://picsum.photos/seed/tourney/400/600" alt="Tournaments" fill className="object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold font-headline">Tournaments</h3>
                    </div>
                </div>
                 <div className="col-span-1">
                    <div className="relative h-full w-full aspect-video rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all group">
                       <Image src="https://picsum.photos/seed/1v1/400/225" alt="1 v 1 Knockouts" fill className="object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                       <h3 className="absolute bottom-4 left-4 text-white text-lg font-bold font-headline">1 v 1 Knockouts</h3>
                    </div>
                </div>
                 <div className="col-span-1">
                    <div className="relative h-full w-full aspect-video rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all group">
                        <Image src="https://picsum.photos/seed/challenge/400/225" alt="Challenges" fill className="object-cover group-hover:scale-105 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <h3 className="absolute bottom-4 left-4 text-white text-lg font-bold font-headline">Challenges</h3>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="w-full mb-24 px-4 md:px-6">
        <div className="container max-w-4xl">
          <div className="flex flex-col md:flex-row gap-2 bg-card p-2 rounded-lg border border-border shadow-lg shadow-black/20">
               <Select>
                  <SelectTrigger className="md:w-[200px] bg-muted border-0">
                      <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="All">All Categories</SelectItem>
                      {categories.map(cat => <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>)}
                  </SelectContent>
              </Select>
              <div className="relative flex-1">
                  <Input placeholder="Search your category..." className="h-full pl-4 pr-10 border-0 bg-card focus-visible:ring-0 focus-visible:ring-offset-0" />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
          </div>
        </div>
      </section>

      {/* Trending Games Section */}
      <section className="w-full px-4 md:px-6">
        <div className="container">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">Trending Challenges</h2>
        </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {battles.map((battle) => (
                <CarouselItem key={battle.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <Card className="overflow-hidden group">
                      <Link href={`/battles/${battle.id}`}>
                        <div className="relative aspect-video">
                          <Image src={battle.thumbnailUrl} alt={battle.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        </div>
                        </Link>
                        <CardContent className="p-4 absolute bottom-0 w-full">
                          <h3 className="font-bold text-white truncate">{battle.title}</h3>
                        </CardContent>
                    </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="container">
              <div className="absolute -top-16 right-0 flex gap-2 pr-4 md:pr-6">
                  <CarouselPrevious className="static translate-y-0" />
                  <CarouselNext className="static translate-y-0"/>
              </div>
            </div>
          </Carousel>
      </section>
    </div>
  );
}
