
import { getBattles } from '@/lib/mock-data';
import BattleCard from '@/components/battle-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Trophy, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { DashboardStats } from '@/components/dashboard-stats';
import { WalletCard } from '@/components/wallet-card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function TrendingBattles() {
  const trendingBattles = getBattles({ sortBy: 'Prize Pool' }).slice(0, 3);
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="font-headline flex items-center gap-2">
            <Swords className="w-6 h-6 text-accent" />
            Trending Battles
          </CardTitle>
          <CardDescription>
            The hottest challenges right now. Jump in!
          </CardDescription>
        </div>
        <Button asChild variant="ghost">
          <Link href="/battles">
            View All <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingBattles.map((battle) => (
          <BattleCard key={battle.id} battle={battle} />
        ))}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-headline font-extrabold tracking-tight">
          Welcome back!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ready for your next challenge?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <TrendingBattles />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-lg" />}>
            <DashboardStats />
          </Suspense>

          <Suspense fallback={<Skeleton className="h-[200px] w-full rounded-lg" />}>
            <WalletCard />
          </Suspense>

          <Card className="flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-card to-muted hover:border-accent transition-all">
            <Trophy className="w-12 h-12 text-accent mb-4" />
            <h3 className="font-bold font-headline text-lg">Leaderboard</h3>
            <p className="text-muted-foreground mt-1">
              See where you stand among the best.
            </p>
            <Button asChild variant="secondary" className="mt-4 w-full">
              <Link href="/leaderboard">View Rankings</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
