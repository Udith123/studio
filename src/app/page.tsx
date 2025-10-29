
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Users, Trophy, ChevronRight, ChevronLeft } from "lucide-react";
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

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3l-.5 3h-2.5v6.95c5.06-.98 8.5-5.32 8.5-9.95z"/>
    </svg>
  )
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
    )
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
             <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 2.8 3.2 3 5.2-1.4 1-2.8.5-3.8-.5-1.4-.4-3.4-1.2-5.1-1.2-1.6 0-3.2.3-4.6.8-2.6.9-4.9 2.9-6.3 5.7.8-1.1 1.3-2.5 1.3-4 0-1.2-.4-2.3-1.1-3.2-1-.9-2.7-.4-4.2-1.2.9-.6 1.6-1.5 1.9-2.8.2-1-1.1-1.8-1.1-3.1 0-1.1.7-2.2 1.8-2.7.8.2 1.5.7 2 1.4.3.4.7.7 1.1.9.4.2.9.3 1.3.3.5 0 1-.1 1.5-.2C6.6 4.3 9.4 4 12.1 4c2.8 0 5.4.3 7.8.8 1.1.2 2.1.4 3.1.2z"/>
        </svg>
    )
}


export default function WelcomePage() {
  const categories = getCategories();
  const battles = getBattles();

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col items-center">
      {/* Main Hero Section */}
      <section className="text-center py-16 md:py-24 w-full">
        <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-green-300">
          Your Skill, Your Fortune
        </h1>
        <p className="mt-6 text-lg max-w-2xl mx-auto text-muted-foreground">
          Join the ultimate skill-based gaming arena. Compete in challenges, win big, and prove you're the best.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto text-lg font-bold shadow-[0_0_20px_theme(colors.primary)] hover:shadow-[0_0_30px_theme(colors.primary)] transition-shadow" asChild>
              <Link href="/signup">Register</Link>
            </Button>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="rounded-full"><FacebookIcon /></Button>
              <Button variant="outline" size="icon" className="rounded-full"><GoogleIcon /></Button>
              <Button variant="outline" size="icon" className="rounded-full"><TwitterIcon /></Button>
            </div>
        </div>
      </section>

      {/* Large Cards Section */}
      <section className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all group relative overflow-hidden">
              <div className="flex flex-col items-center text-center">
                  <h2 className="text-4xl font-bold font-headline text-primary">Trending</h2>
                  <p className="mt-2 text-muted-foreground">See what's hot right now</p>
                  <div className="mt-4 flex items-center gap-2 text-green-400">
                      <Users className="w-5 h-5"/>
                      <span className="font-semibold">2,456 Players Online</span>
                  </div>
                   <Image src="https://picsum.photos/seed/trending/600/400" alt="Trending" width={600} height={400} className="rounded-lg mt-6 w-full h-auto aspect-video object-cover" data-ai-hint="trending games" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent group-hover:from-background/50 transition-all"></div>
          </Card>
           <Card className="p-8 bg-card/50 backdrop-blur-sm border-secondary/20 hover:border-secondary/50 transition-all group relative overflow-hidden">
              <div className="flex flex-col items-center text-center">
                  <h2 className="text-4xl font-bold font-headline text-secondary">Win Big</h2>
                  <p className="mt-2 text-muted-foreground">High stakes, high rewards</p>
                  <div className="mt-4 flex items-center gap-2 text-blue-400">
                      <Trophy className="w-5 h-5"/>
                      <span className="font-semibold">₹1,00,000 Prize Pool</span>
                  </div>
                   <Image src="https://picsum.photos/seed/winbig/600/400" alt="Win Big" width={600} height={400} className="rounded-lg mt-6 w-full h-auto aspect-video object-cover" data-ai-hint="prize trophy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent group-hover:from-background/50 transition-all"></div>
          </Card>
      </section>

      {/* Search Bar Section */}
      <section className="w-full max-w-3xl mb-24">
          <div className="flex flex-col md:flex-row gap-2 bg-card p-2 rounded-lg border border-border">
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
      </section>

      {/* Trending Games Section */}
      <section className="w-full">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">Trending Challenges</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl"
          >
            <CarouselContent>
              {battles.map((battle) => (
                <CarouselItem key={battle.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <Card className="overflow-hidden group">
                     <Link href={`/battles/${battle.id}`}>
                      <div className="relative aspect-square">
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
            <div className="absolute -top-16 right-0 flex gap-2">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0"/>
            </div>
          </Carousel>
      </section>
    </div>
  );
}
