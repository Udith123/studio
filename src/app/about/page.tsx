
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/logo";
import { Trophy, Users, Star, Gem } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getTopUsers } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";


export default function AboutPage() {
  const topUsers = getTopUsers(3);
   const rankColors = [
    "text-amber-400", // 1st
    "text-slate-400", // 2nd
    "text-amber-600", // 3rd
  ];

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
      
      <div className="mb-20">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">Climb the Ranks</h2>
        <Card className="max-w-4xl mx-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Rank</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead className="text-right">XP</TableHead>
                        <TableHead className="text-right">Cash Earned</TableHead>
                        <TableHead>Level</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                {topUsers.map((user, index) => (
                    <TableRow key={user.id}>
                    <TableCell className={`font-bold text-lg ${rankColors[index] || ''}`}>{index + 1}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={user.avatarUrl} alt={user.name} />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{user.name}</p>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="text-right font-medium flex items-center justify-end gap-1">
                        <Gem className="w-4 h-4 text-blue-400"/>
                        {user.xp.toLocaleString()}
                    </TableCell>
                     <TableCell className="text-right font-medium">
                       ₹{user.cashEarned.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{user.level}</Badge>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </Card>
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
