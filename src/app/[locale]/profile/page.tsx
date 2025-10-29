
import { getUserById, getBattles, getSubmissionsForUser } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Award, Gem, Trophy, Settings, Swords, Edit, Upload } from "lucide-react";
import BattleCard from "@/components/battle-card";

export default function ProfilePage() {
    // In a real app, this would come from params or logged-in user context
    const userId = 'user-1';
    const user = getUserById(userId);
    
    if (!user) {
        notFound();
    }
    
    const battles = getBattles(); // Mock: get battles user joined
    const submissions = getSubmissionsForUser(user.id);

    return (
        <div className="w-full">
            {/* Profile Header */}
            <div className="relative h-48 md:h-64">
                <Image src={user.coverBannerUrl} alt="Cover Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute top-4 right-4">
                    <Button variant="secondary" size="sm"><Edit className="w-4 h-4 mr-2"/>Edit Cover</Button>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div className="relative">
                        <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background shadow-lg">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <Button variant="secondary" size="icon" className="absolute bottom-2 right-2 rounded-full h-8 w-8">
                           <Upload className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* User Info */}
            <div className="text-center mt-24">
                <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
                <div className="mt-2 flex justify-center items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1"><Gem className="w-4 h-4 text-blue-400"/> {user.xp} XP</div>
                    <div className="flex items-center gap-1"><Trophy className="w-4 h-4 text-amber-400"/> {user.wins} Wins</div>
                    <div className="flex items-center gap-1"><Award className="w-4 h-4 text-green-500"/> {user.level}</div>
                </div>
                 <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {user.badges.map(badge => <Badge key={badge} variant="outline">{badge}</Badge>)}
                </div>
            </div>

            {/* Content Tabs */}
            <div className="container mx-auto px-4 md:px-6 py-12">
                 <Tabs defaultValue="battles" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="battles"><Swords className="w-4 h-4 mr-2 hidden sm:inline-block"/>My Battles</TabsTrigger>
                        <TabsTrigger value="submissions"><Upload className="w-4 h-4 mr-2 hidden sm:inline-block"/>My Submissions</TabsTrigger>
                        <TabsTrigger value="feedback" disabled>Feedback</TabsTrigger>
                        <TabsTrigger value="settings"><Settings className="w-4 h-4 mr-2 hidden sm:inline-block"/>Settings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="battles" className="mt-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                           {battles.slice(0, 3).map(battle => (
                                <BattleCard key={battle.id} battle={battle} />
                           ))}
                       </div>
                    </TabsContent>
                    <TabsContent value="submissions" className="mt-6">
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {submissions.map(sub => (
                                <Card key={sub.id} className="overflow-hidden">
                                    <Image src={sub.fileUrl} alt={sub.projectTitle} width={400} height={300} className="w-full aspect-video object-cover"/>
                                    <CardContent className="p-4">
                                        <h3 className="font-bold truncate">{sub.projectTitle}</h3>
                                        <p className="text-sm text-muted-foreground">Votes: {sub.votes}</p>
                                    </CardContent>
                                </Card>
                            ))}
                         </div>
                    </TabsContent>
                    <TabsContent value="settings" className="mt-6">
                        <Card className="max-w-xl mx-auto">
                            <CardContent className="p-6 space-y-4">
                                <h3 className="text-xl font-bold font-headline">Account Settings</h3>
                                <Button variant="outline">Change Password</Button>
                                <Button variant="destructive">Delete Account</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
