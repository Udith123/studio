"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("text-2xl font-bold font-headline text-primary hover:text-accent transition-colors", className)}>
      SKILLER <span className="text-accent">🎯</span>
    </Link>
  );
}
