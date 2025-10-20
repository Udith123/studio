"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { Heart, Loader2 } from "lucide-react";
import type { Submission, User } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { aiSuggestedTags } from "@/ai/flows/ai-suggested-tags";
import { useToast } from "@/hooks/use-toast";

type SubmissionCardProps = {
  submission: Submission;
  creator?: User;
};

export default function SubmissionCard({ submission, creator }: SubmissionCardProps) {
  const [votes, setVotes] = useState(submission.votes);
  const [isVoted, setIsVoted] = useState(false);
  const [aiTags, setAiTags] = useState<string[]>(submission.aiTags || []);
  const [isLoadingTags, setIsLoadingTags] = useState(false);
  const { toast } = useToast();

  const handleVote = () => {
    if (!isVoted) {
      setVotes(votes + 1);
      setIsVoted(true);
    } else {
      setVotes(votes - 1);
      setIsVoted(false);
    }
  };

  const fetchAiTags = async () => {
    if (aiTags.length > 0) return;
    setIsLoadingTags(true);
    try {
        const result = await aiSuggestedTags({
            submissionDescription: submission.description,
            submissionFileUrl: submission.fileUrl,
        });
        setAiTags(result.tags);
    } catch (error) {
        console.error("Failed to fetch AI tags:", error);
        toast({
            title: "Error",
            description: "Could not fetch AI suggestions.",
            variant: "destructive",
        });
    } finally {
        setIsLoadingTags(false);
    }
  };


  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-video">
        <Image src={submission.fileUrl} alt={submission.projectTitle} fill className="object-cover" />
        <div className="absolute top-2 right-2 flex gap-1">
            {isLoadingTags ? <Loader2 className="w-4 h-4 animate-spin text-white"/> : 
             aiTags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">{tag}</Badge>
            ))}
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold font-headline truncate">{submission.projectTitle}</h3>
        <div className="flex items-center justify-between mt-2">
          {creator && (
            <Link href={`/profile`} className="flex items-center gap-2 group/avatar">
              <Avatar className="w-8 h-8">
                <AvatarImage src={creator.avatarUrl} alt={creator.name} />
                <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground group-hover/avatar:text-primary">{creator.name}</span>
            </Link>
          )}
          <Button variant={isVoted ? "default" : "outline"} size="sm" onClick={handleVote} className="w-[80px]">
            <Heart className={`w-4 h-4 mr-2 ${isVoted ? 'fill-current' : ''}`} />
            {votes}
          </Button>
        </div>
        {!isLoadingTags && aiTags.length === 0 && (
            <Button variant="link" size="sm" onClick={fetchAiTags} className="p-0 h-auto mt-2 text-xs">
                Get AI Tags
            </Button>
        )}
      </CardContent>
    </Card>
  );
}
