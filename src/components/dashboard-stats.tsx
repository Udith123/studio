'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { doc } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';

export function DashboardStats() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isUserDocLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDocLoading;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-24" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-baseline">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-8 w-20" />
          </div>
          <Skeleton className="h-2.5 w-full" />
          <Skeleton className="h-4 w-1/2 ml-auto" />
        </CardContent>
      </Card>
    );
  }

  if (!userProfile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Your Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Could not load user stats.</p>
        </CardContent>
      </Card>
    );
  }
  
  const xpToNextLevel = 500; // Mock data
  const xpProgress = userProfile
    ? (userProfile.xp % xpToNextLevel) / xpToNextLevel * 100
    : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Your Stats</CardTitle>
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
  );
}
