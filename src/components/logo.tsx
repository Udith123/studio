import Link from "next/link";
import { cn } from "@/lib/utils";
import { Swords } from "lucide-react";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("text-2xl font-bold font-headline text-white hover:text-primary transition-colors flex items-center gap-2", className)}>
      <Swords className="w-7 h-7 text-primary" />
      SKILLER
    </Link>
  );
}
