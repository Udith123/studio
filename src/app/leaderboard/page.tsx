
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTopUsers } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Award, Gem, Trophy } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCategories } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";

export default function LeaderboardPage() {
    const users = getTopUsers(10);
    const categories = getCategories();

    const rankColors = [
        "text-amber-400", // 1st
        "text-slate-400", // 2nd
        "text-amber-600", // 3rd
    ]

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Leaderboard</h1>
        <p className="mt-4 text-lg text-muted-foreground">See who is climbing the ranks in the Skiller arena.</p>
      </div>

      <Tabs defaultValue="all-time" className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <TabsList className="grid grid-cols-3 w-full sm:w-auto">
                <TabsTrigger value="all-time">All Time</TabsTrigger>
                <TabsTrigger value="this-month">This Month</TabsTrigger>
                <TabsTrigger value="this-week">This Week</TabsTrigger>
            </TabsList>
            <div className="w-full sm:w-auto sm:min-w-[180px]">
                <Select defaultValue="All">
                    <SelectTrigger>
                        <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Categories</SelectItem>
                        {categories.map(cat => <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
        </div>
        
        <Card>
            <TabsContent value="all-time">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead className="w-[80px]">Rank</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead className="text-right">XP</TableHead>
                    <TableHead className="text-right">Wins</TableHead>
                    <TableHead className="text-right">Cash Earned</TableHead>
                    <TableHead>Badges</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {users.map((user, index) => (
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
                                <p className="text-sm text-muted-foreground">{user.level}</p>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="text-right font-medium flex items-center justify-end gap-1">
                        <Gem className="w-4 h-4 text-blue-400"/>
                        {user.xp.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-medium flex items-center justify-end gap-1">
                        <Trophy className="w-4 h-4 text-amber-400"/>
                        {user.wins}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                        ₹{user.cashEarned.toLocaleString()}
                    </TableCell>
                    <TableCell>
                        <div className="flex flex-wrap gap-1">
                            {user.badges.slice(0, 2).map(badge => <Badge key={badge} variant="secondary">{badge}</Badge>)}
                        </div>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </TabsContent>
            {/* Other tabs can be implemented similarly */}
            <TabsContent value="this-month">
                <div className="text-center py-16 text-muted-foreground">Monthly leaderboard coming soon.</div>
            </TabsContent>
            <TabsContent value="this-week">
                <div className="text-center py-16 text-muted-foreground">Weekly leaderboard coming soon.</div>
            </TabsContent>
        </Card>
      </Tabs>
    </div>
  );
}
