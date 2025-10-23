'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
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
import { Wallet, Trophy, Swords, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { doc } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const trendingBattles = getBattles({ sortBy: 'Prize Pool' }).slice(0, 3);
  
  const userDocRef = useMemoFirebase(() => {
      if (!firestore || !user) return null;
      return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const walletDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    // Path to the wallet document within the user's wallet subcollection
    return doc(firestore, 'users', user.uid, 'wallet', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isUserDocLoading } = useDoc(userDocRef);
  const { data: wallet, isLoading: isWalletLoading } = useDoc(walletDocRef);

  const isLoading = isUserLoading || isUserDocLoading || isWalletLoading;

  if (isLoading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!userProfile || !wallet) {
    // This can happen briefly while documents are being created for a new user
     return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const xpToNextLevel = 500; // Mock data
  const xpProgress = userProfile
    ? (userProfile.xp % xpToNextLevel) / xpToNextLevel * 100
    : 0;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-headline font-extrabold tracking-tight">
          Welcome back, {user?.displayName?.split(' ')[0] || 'Skiller'}!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ready for your next challenge?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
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
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">
                Your Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-2xl text-primary">
                  {userProfile.xp.toLocaleString()} XP
                </span>
                <span className="text-lg font-semibold bg-primary/10 px-3 py-1 rounded-md text-primary">
                  {userProfile.level}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5">
                <Progress value={xpProgress} className="h-2.5" />
              </div>
              <p className="text-sm text-muted-foreground mt-1 text-right">
                {(userProfile.xp % xpToNextLevel)} / {xpToNextLevel} to next level
              </p>
            </CardContent>
          </Card>

          <Card className="flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-card to-muted hover:border-primary transition-all">
            <Wallet className="w-12 h-12 text-primary mb-4" />
            <h3 className="font-bold font-headline text-lg">My Wallet</h3>
            <p className="text-3xl font-bold mt-1">
              ₹{wallet ? wallet.balance.toLocaleString() : '0'}
            </p>
            <Button asChild className="mt-4 w-full">
              <Link href="/wallet">Manage Funds</Link>
            </Button>
          </Card>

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
