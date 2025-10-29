
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getBattles, getCategories } from "@/lib/mock-data";
import BattleCard from "@/components/battle-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ExploreBattlesPage() {
  const searchParams = useSearchParams();
  const allCategories: Category[] = getCategories();
  const filterCategories = [{ id: 'all', name: 'All' }, ...allCategories];

  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || "All");
  const [sortBy, setSortBy] = useState("Newest");
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'All');
    setSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);

  const battles = getBattles({ category: activeCategory, sortBy, query: searchTerm });

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Explore Battles</h1>
        <p className="mt-4 text-lg text-muted-foreground">Find your next challenge and prove your skills.</p>
      </div>

      <div className="sticky top-16 z-40 bg-background/90 backdrop-blur-sm py-4 mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative flex-1 w-full">
                <Input 
                placeholder="Search battles..." 
                className="h-10 pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
            <div className="w-full md:w-auto md:min-w-[180px]">
                <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Newest">Newest</SelectItem>
                    <SelectItem value="Ending Soon">Ending Soon</SelectItem>
                    <SelectItem value="Prize Pool">Prize Pool</SelectItem>
                </SelectContent>
                </Select>
            </div>
        </div>
        <div className="w-full overflow-x-auto pb-2">
        <div className="flex gap-2">
        {filterCategories.map((category) => (
            <Button
            key={category.id}
            variant={activeCategory === category.name ? "default" : "outline"}
            onClick={() => setActiveCategory(category.name)}
            className={cn("shrink-0", activeCategory === category.name && "shadow-md")}
            >
            {category.name}
            </Button>
        ))}
        </div>
        </div>
      </div>

      {battles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {battles.map((battle) => (
            <BattleCard key={battle.id} battle={battle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No battles found.</p>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}

    