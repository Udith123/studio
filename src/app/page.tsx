

'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { PlaceHolderImages } from "@/lib/placeholder-images";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <title>Google</title>
        <path
          d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 2.04-4.88 2.04-5.87 0-10.6-4.85-10.6-10.8s4.73-10.8 10.6-10.8c3.38 0 5.6 1.45 6.98 2.72l2.44-2.44C20.44 1.25 17.02 0 12.48 0 5.6 0 0 5.6 0 12.5S5.6 25 12.48 25c6.9 0 10.92-4.75 10.92-11.08 0-.8-.08-1.56-.2-2.32H12.48z"
          fill="currentColor"
        />
      </svg>
    );
}


export default function WelcomePage() {
  const categories = getCategories();
  const battles = getBattles();
  const grandLeagueImage = PlaceHolderImages.find(p => p.id === 'hero-image-grand-league');
  const tournamentImage = PlaceHolderImages.find(p => p.id === 'hero-image-tournaments');
  const knockoutImage = PlaceHolderImages.find(p => p.id === 'hero-image-knockout');
  const challengesImage = PlaceHolderImages.find(p => p.id === 'hero-image-challenges');

  return (
    <div className="w-full">
      {/* Main Hero Section */}
      <section className="w-full py-16 md:py-24 flex justify-center">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-start text-left">
                <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-green-300">
                    Your Skill, Your Fortune
                </h1>
                <p className="mt-6 text-lg max-w-xl text-muted-foreground">
                    Join the ultimate skill-based gaming arena. Compete in challenges, win big, and prove you're the best.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-start gap-4 w-full">
                    <Button size="lg" className="w-full sm:w-auto text-lg font-bold shadow-[0_0_20px_theme(colors.primary)] hover:shadow-[0_0_30px_theme(colors.primary)] transition-shadow" asChild>
                        <Link href="/signup">Register</Link>
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      <GoogleIcon className="mr-2 h-5 w-5" />
                      Sign in with Google
                    </Button>
                </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="flex flex-col gap-4">
                  {grandLeagueImage && (
                    <Link href="/battles" className="group">
                      <div className="relative overflow-hidden rounded-lg">
                        <Image 
                          src={grandLeagueImage.imageUrl}
                          alt={grandLeagueImage.description}
                          width={240} 
                          height={170} 
                          className="shadow-2xl shadow-blue-500/20 group-hover:scale-105 transition-transform border-2 border-transparent group-hover:border-primary object-cover"
                          data-ai-hint={grandLeagueImage.imageHint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                         <div className="absolute bottom-4 left-4">
                            <h3 className="font-bold text-2xl text-white font-headline">Grand League</h3>
                         </div>
                      </div>
                    </Link>
                  )}
                  {tournamentImage && (
                    <Link href="/battles" className="group">
                      <div className="relative overflow-hidden rounded-lg">
                        <Image 
                          src={tournamentImage.imageUrl}
                          alt={tournamentImage.description}
                          width={240} 
                          height={170} 
                          className="shadow-2xl shadow-blue-500/20 group-hover:scale-105 transition-transform border-2 border-transparent group-hover:border-primary object-cover"
                          data-ai-hint={tournamentImage.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                         <div className="absolute bottom-4 left-4">
                            <h3 className="font-bold text-2xl text-white font-headline">Tournaments</h3>
                         </div>
                      </div>
                    </Link>
                  )}
              </div>
               <div className="flex flex-col gap-4">
                    <Link href="/battles" className="group">
                      <div className="relative overflow-hidden rounded-lg">
                        {knockoutImage && <Image 
                          src={knockoutImage.imageUrl}
                          alt={knockoutImage.description}
                          width={240} 
                          height={170} 
                          className="shadow-2xl shadow-red-500/20 group-hover:scale-105 transition-transform border-2 border-transparent group-hover:border-destructive object-cover"
                          data-ai-hint={knockoutImage.imageHint}
                        />}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                            <h3 className="font-bold text-2xl text-white font-headline">1v1 Knockouts</h3>
                        </div>
                      </div>
                    </Link>
                    <Link href="/battles" className="group">
                      <div className="relative overflow-hidden rounded-lg">
                        {challengesImage && <Image 
                          src={challengesImage.imageUrl}
                          alt={challengesImage.description}
                          width={240} 
                          height={170} 
                          className="shadow-2xl shadow-green-500/20 group-hover:scale-105 transition-transform border-2 border-transparent group-hover:border-accent object-cover"
                          data-ai-hint={challengesImage.imageHint}
                        />}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                            <h3 className="font-bold text-2xl text-white font-headline">Challenges</h3>
                         </div>
                      </div>
                    </Link>
              </div>
            </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="w-full mb-24 px-4 md:px-6">
        <div className="container">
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
