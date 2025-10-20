import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Trophy, Usb, Paintbrush, Code, Mic, Camera, PenTool, ChevronRight, Star, Award, Gem } from "lucide-react";
import type { Battle, Category, User } from "@/lib/types";
import { getBattles, getCategories, getTopUsers } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const skillIcons = [
  { icon: Paintbrush, name: "Design" },
  { icon: Code, name: "Coding" },
  { icon: Mic, name: "Music" },
  { icon: Camera, name: "Video" },
  { icon: PenTool, name: "Writing" },
];

export default function DashboardPage() {
  const categories: Category[] = getCategories();
  const topUsers: User[] = getTopUsers(3);

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary via-primary to-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="relative max-w-3xl mx-auto">
              {skillIcons.map((skill, index) => (
                <skill.icon 
                  key={index} 
                  className="absolute text-accent/20 animate-pulse"
                  style={{
                    top: `${20 + Math.sin(index * 2) * 40}%`,
                    left: `${20 + Math.cos(index * 2) * 40}%`,
                    transform: `translate(-50%, -50%)`,
                    animationDelay: `${index * 0.2}s`,
                    width: 'clamp(2rem, 5vw, 4rem)',
                    height: 'clamp(2rem, 5vw, 4rem)',
                  }}
                />
              ))}
              <div className="relative backdrop-blur-sm p-6 rounded-lg">
                <h1 className="text-4xl font-headline font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground text-balance">
                  Join India’s First Skill Battle Arena <span className="text-accent">🎯</span>
                </h1>
                <p className="mt-4 max-w-[600px] mx-auto text-primary-foreground/80 md:text-xl">
                  Show your talent. Win real rewards. Earn respect.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/battles">Join Battle</Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="font-bold">
                    <Link href="/battles">Explore Challenges</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-headline font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">How It Works</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <BrainCircuit className="h-12 w-12 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-bold font-headline">Pick a Skill Battle</h3>
                <p className="mt-2 text-muted-foreground">Choose from a wide range of categories that match your skills.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Usb className="h-12 w-12 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-bold font-headline">Submit Your Best Work</h3>
                <p className="mt-2 text-muted-foreground">Upload your entry and showcase your talent to the world.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Trophy className="h-12 w-12 text-primary" />
                </div>
                <h3 className="mt-4 text-xl font-bold font-headline">Get Votes & Win Cash</h3>
                <p className="mt-2 text-muted-foreground">Community votes and AI scoring determine the winner. Earn cash and respect.</p>              </div>
            </div>
          </div>
        </section>

        {/* Popular Categories Section */}
        <section id="categories" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-headline font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Popular Categories</h2>
            <p className="max-w-[600px] text-center mx-auto mt-4 text-muted-foreground">Find the perfect battleground for your creative and technical talents.</p>
            <div className="mt-12">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {categories.map((category, index) => {
                    const Icon = skillIcons.find(i => i.name.toLowerCase() === category.name.toLowerCase())?.icon || Star;
                    return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <Card className="overflow-hidden group">
                          <CardContent className="flex flex-col items-center justify-center p-6 aspect-square bg-gradient-to-br from-card to-muted">
                              <Icon className="w-16 h-16 text-primary transition-transform group-hover:scale-110" />
                              <h3 className="mt-4 text-2xl font-bold font-headline">{category.name}</h3>
                              <Button asChild variant="ghost" className="mt-4 text-accent">
                                <Link href="/battles">
                                  View Battles <ChevronRight className="w-4 h-4 ml-2" />
                                </Link>
                              </Button>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  )})}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Leaderboard Preview Section */}
        <section id="leaderboard" className="w-full py-12 mdpy-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center text-center">
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">Top Players</h2>
              <p className="max-w-[600px] mt-4 text-muted-foreground">Meet the champions of Skiller. Are you next?</p>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl">
                {topUsers.map((user, index) => {
                  const avatarImage = PlaceHolderImages.find(p => p.id === `user-${(index % 5) + 1}`);
                  return (
                    <Card key={user.id} className="p-6 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-shadow">
                      <Avatar className="w-24 h-24 border-4 border-accent">
                        <AvatarImage src={avatarImage?.imageUrl} alt={user.name} data-ai-hint={avatarImage?.imageHint} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <h3 className="mt-4 text-xl font-bold font-headline">{user.name}</h3>
                      <div className="mt-2 flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Gem className="w-4 h-4 text-blue-400"/>
                          <span>{user.xp} XP</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Trophy className="w-4 h-4 text-amber-400" />
                          <span>{user.wins} Wins</span>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-sm">
                        <Award className="w-4 h-4 text-green-500" />
                        <span>{user.level}</span>
                      </div>
                      <Button asChild variant="outline" className="mt-6">
                        <Link href="/profile">Follow</Link>
                      </Button>
                    </Card>
                  )
                })}
              </div>
              <Button asChild size="lg" className="mt-12 font-bold">
                <Link href="/leaderboard">
                  View Full Leaderboard <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
