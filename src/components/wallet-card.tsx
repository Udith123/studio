'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Wallet } from 'lucide-react';
import Link from 'next/link';
import { doc } from 'firebase/firestore';
import { Card } from './ui/card';
import { Skeleton } from './ui/skeleton';

export function WalletCard() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const walletDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid, 'wallet', user.uid);
  }, [firestore, user]);

  const { data: wallet, isLoading: isWalletLoading } = useDoc(walletDocRef);

  const isLoading = isUserLoading || isWalletLoading;

  if (isLoading) {
    return (
      <Card className="flex flex-col items-center justify-center p-6 text-center">
        <Wallet className="w-12 h-12 text-primary mb-4" />
        <h3 className="font-bold font-headline text-lg">My Wallet</h3>
        <Skeleton className="h-9 w-24 mt-1" />
        <Skeleton className="h-10 w-full mt-4" />
      </Card>
    );
  }

  return (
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
  );
}
