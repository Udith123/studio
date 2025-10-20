import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/home" className={cn("text-2xl font-bold font-headline text-primary hover:text-accent transition-colors", className)}>
      SkillVerse <span className="text-accent">🎯</span>
    </Link>
  );
}
