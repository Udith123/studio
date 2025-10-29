
import { getBattleById } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Trophy, Users, CheckCircle, FileText, Info } from "lucide-react";
import Link from "next/link";

type CountdownProps = {
  endDate: string;
};

// This is a server component, so we do a static calculation.
// A client component would be needed for a live countdown.
function StaticCountdown({ endDate }: CountdownProps) {
  const difference = new Date(endDate).getTime() - new Date().getTime();
  let timeLeft = "Ended";
  if (difference > 0) {
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    timeLeft = `${days}d ${hours}h left`;
  }
  return (
    <div className="flex items-center gap-2">
      <Clock className="w-5 h-5" />
      <span>{timeLeft}</span>
    </div>
  );
}

export default function BattleDetailsPage({ params }: { params: { battleId: string } }) {
  const battle = getBattleById(params.battleId);

  if (!battle) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-8">
        <Image
          src={battle.thumbnailUrl}
          alt={battle.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-8">
          <Badge className="w-fit mb-2">{battle.category}</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-white">{battle.title}</h1>
          <p className="mt-2 text-lg text-white/80">{battle.status}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Info className="w-6 h-6" />
                Challenge Description
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Objective</h3>
                <p className="text-muted-foreground">{battle.description}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Deliverable Type</h3>
                <p className="text-muted-foreground">{battle.deliverableType}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Judging Criteria
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {battle.judgingCriteria.map((criterion, index) => (
                  <li key={index}>{criterion}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-primary/5">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Trophy className="w-6 h-6 text-amber-500"/>
                Prize Pool
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p className="text-4xl font-bold text-center text-primary">₹{battle.prizePool.toLocaleString()}</p>
                <div className="pt-4 text-sm text-muted-foreground space-y-1">
                    <div className="flex justify-between"><span>🥇 1st Place:</span> <span className="font-medium text-foreground">{battle.prizeSplit.winner}%</span></div>
                    <div className="flex justify-between"><span>🥈 2nd Place:</span> <span className="font-medium text-foreground">{battle.prizeSplit.second}%</span></div>
                    <div className="flex justify-between"><span>🥉 3rd Place:</span> <span className="font-medium text-foreground">{battle.prizeSplit.third}%</span></div>
                </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="font-semibold">Entry Fee:</span>
                <span className="font-bold text-primary">₹{battle.entryFee}</span>
              </div>
              <div className="flex justify-between items-center text-muted-foreground">
                <div className="flex items-center gap-2"><Users className="w-5 h-5"/><span>Participants:</span></div>
                <span>{battle.participants} / {battle.maxParticipants}</span>
              </div>
               <div className="flex justify-between items-center text-muted-foreground">
                <StaticCountdown endDate={battle.endDate} />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <Button size="lg" className="w-full font-bold">Join Battle</Button>
            <Button size="lg" variant="secondary" className="w-full font-bold" asChild>
                <Link href={`/battles/${battle.id}/vote`}>
                    <FileText className="w-4 h-4 mr-2"/>
                    View Submissions
                </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
