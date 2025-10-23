import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/logo";
import { Trophy, Users, Star } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-16">
        <Logo className="text-5xl mb-4 inline-block" />
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">About Skiller</h1>
        <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
          Welcome to India's first skill battle arena—a platform designed for creators, innovators, and masters of their craft to compete, win, and earn respect.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center mb-20">
        <div className="flex flex-col items-center">
          <Trophy className="w-12 h-12 text-accent mb-4"/>
          <h3 className="text-xl font-bold font-headline">Compete & Win</h3>
          <p className="text-muted-foreground mt-2">Engage in thrilling battles across various categories and win real cash prizes and exclusive rewards.</p>
        </div>
        <div className="flex flex-col items-center">
          <Users className="w-12 h-12 text-accent mb-4"/>
          <h3 className="text-xl font-bold font-headline">Community & Respect</h3>
          <p className="text-muted-foreground mt-2">Join a vibrant community of skilled individuals. Get your work rated, earn badges, and climb the leaderboard.</p>
        </div>
        <div className="flex flex-col items-center">
          <Star className="w-12 h-12 text-accent mb-4"/>
          <h3 className="text-xl font-bold font-headline">Showcase Your Talent</h3>
          <p className="text-muted-foreground mt-2">Build your profile, showcase your best work, and get recognized for your unique talents and creativity.</p>
        </div>
      </div>

      <Card className="bg-primary/5">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Our Mission</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center max-w-4xl mx-auto text-lg text-muted-foreground">
            Our mission is to democratize skill recognition. We believe that every talent deserves a stage and every creator deserves to be rewarded. Skiller provides that stage, empowering individuals to turn their passion into prestige and profit. We are committed to fostering a fair, competitive, and supportive environment where skill is the ultimate currency.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
