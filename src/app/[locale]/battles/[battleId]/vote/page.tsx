
import { getBattleById, getSubmissionsForBattle, getUserById } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import SubmissionCard from "@/components/submission-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VotingPage({ params }: { params: { battleId: string } }) {
  const battle = getBattleById(params.battleId);
  if (!battle) {
    notFound();
  }
  
  const submissions = getSubmissionsForBattle(params.battleId);
  // In a real app, you'd sort this based on the active tab
  const sortedSubmissions = [...submissions].sort((a,b) => b.votes - a.votes);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Vote for the Best!</h1>
        <p className="mt-4 text-lg text-muted-foreground">Your vote counts. Help decide the winner of the "{battle.title}" battle.</p>
        <div className="mt-4 inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full">
            Voting ends in {new Date(battle.endDate).toLocaleDateString()} ⏳
        </div>
      </div>

      <Tabs defaultValue="most-voted" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
          <TabsTrigger value="most-voted">Most Voted</TabsTrigger>
          <TabsTrigger value="newest">Newest</TabsTrigger>
          <TabsTrigger value="ai-recommended">AI Recommended</TabsTrigger>
        </TabsList>
        <TabsContent value="most-voted">
            {sortedSubmissions.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sortedSubmissions.map((submission) => {
                        const creator = getUserById(submission.userId);
                        return <SubmissionCard key={submission.id} submission={submission} creator={creator} />;
                    })}
                </div>
            ): (
                 <div className="text-center py-16">
                    <p className="text-xl text-muted-foreground">No submissions yet. Be the first!</p>
                </div>
            )}
        </TabsContent>
        <TabsContent value="newest">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedSubmissions.reverse().map((submission) => {
                    const creator = getUserById(submission.userId);
                    return <SubmissionCard key={submission.id} submission={submission} creator={creator} />;
                })}
            </div>
        </TabsContent>
        <TabsContent value="ai-recommended">
             <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">AI Recommendations coming soon!</p>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
