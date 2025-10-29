
import { getBattleById } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { UploadCloud } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

// This is a server component, so we do a static calculation.
// A client component would be needed for a live progress bar.
function StaticDeadlineProgress({ startDate, endDate }: { startDate: string, endDate: string }) {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const now = new Date().getTime();
    const totalDuration = end - start;
    const elapsed = now - start;
    const progress = Math.max(0, Math.min(100, (elapsed / totalDuration) * 100));

    return <Progress value={progress} className="w-full" />;
}

export default function SubmitPage({ params }: { params: { battleId: string } }) {
  const battle = getBattleById(params.battleId);

  if (!battle) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Submit Your Entry</CardTitle>
          <CardDescription>
            For the battle: <Link href={`/battles/${battle.id}`} className="text-primary hover:underline">{battle.title}</Link>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Time Remaining</Label>
            <StaticDeadlineProgress startDate={battle.startDate} endDate={battle.endDate} />
            <p className="text-sm text-muted-foreground">Deadline: {new Date(battle.endDate).toLocaleString()}</p>
          </div>
        
          <div className="space-y-2">
            <Label htmlFor="upload">Your Submission</Label>
            <div className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                <UploadCloud className="w-10 h-10 text-muted-foreground mb-2"/>
                <p className="text-sm text-muted-foreground"><span className="font-semibold text-primary">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-muted-foreground">Allowed types: {battle.deliverableType}. Max 20MB.</p>
                <Input id="upload" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="title">Project Title</Label>
            <Input id="title" placeholder="e.g., My Awesome Project" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Short Description</Label>
            <Textarea id="description" placeholder="Describe your submission (150 characters max)" maxLength={150} />
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="public-entry" />
            <Label htmlFor="public-entry">Make my entry public immediately</Label>
          </div>
          <p className="text-xs text-muted-foreground">If not selected, your entry will be private until voting starts.</p>
          
          <Button size="lg" className="w-full font-bold">Submit Entry</Button>
        </CardContent>
      </Card>
    </div>
  );
}
