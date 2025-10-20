"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Battle } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { Users, Trophy, Clock } from "lucide-react";

type BattleCardProps = {
  battle: Battle;
};

const Countdown = ({ endDate }: { endDate: string }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(endDate).getTime() - new Date().getTime();
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        setTimeLeft(`${days}d ${hours}h ${minutes}m left`);
      } else {
        setTimeLeft("Ended");
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // Update every minute
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <Clock className="w-4 h-4" />
      <span>{timeLeft}</span>
    </div>
  );
};


export default function BattleCard({ battle }: BattleCardProps) {
    const participantProgress = (battle.participants / battle.maxParticipants) * 100;
  return (
    <Card className="w-full overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
        <Link href={`/battles/${battle.id}`}>
            <div className="relative">
                <Image
                    src={battle.thumbnailUrl}
                    alt={battle.title}
                    width={600}
                    height={400}
                    className="aspect-video object-cover w-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-background/80 px-2 py-1 rounded-full text-xs font-semibold">{battle.category}</div>
            </div>
        </Link>
      <CardHeader>
        <Link href={`/battles/${battle.id}`} className="hover:text-accent">
            <CardTitle className="font-headline tracking-tight text-xl truncate">{battle.title}</CardTitle>
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500"/>
                <span className="font-bold text-lg text-foreground">₹{battle.prizePool.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2">
                 <span className="font-semibold text-foreground">Entry: ₹{battle.entryFee}</span>
            </div>
        </div>
        
        <div>
            <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Participants</span>
                </div>
                <span className="text-sm font-medium text-foreground">{battle.participants}/{battle.maxParticipants}</span>
            </div>
            <Progress value={participantProgress} className="h-2" />
        </div>

        <div className="text-center">
            <Countdown endDate={battle.endDate} />
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full font-bold">
          <Link href={`/battles/${battle.id}`}>Join Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
