
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getCategories } from "@/lib/mock-data";

export default function CreateBattlePage() {
    const categories = getCategories();
    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-8">Create New Battle</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Battle Details</CardTitle>
                    <CardDescription>Fill out the form to create a new skill battle.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" placeholder="e.g., Logo Design Showdown" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                         <Select>
                            <SelectTrigger id="category">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(cat => (
                                    <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Describe the battle objective, rules, etc." />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="entry-fee">Entry Fee (₹)</Label>
                        <Input id="entry-fee" type="number" placeholder="20" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="max-participants">Max Participants</Label>
                        <Input id="max-participants" type="number" placeholder="100" />
                    </div>
                      <div className="space-y-2">
                        <Label htmlFor="start-date">Start Date</Label>
                        <Input id="start-date" type="date" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="end-date">End Date</Label>
                        <Input id="end-date" type="date" />
                    </div>
                    <div className="md:col-span-2">
                        <Label>Prize Split (%)</Label>
                        <div className="grid grid-cols-3 gap-4 mt-2">
                            <div className="space-y-1">
                                <Label htmlFor="winner-split" className="text-sm">Winner</Label>
                                <Input id="winner-split" type="number" placeholder="60" />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="second-split" className="text-sm">2nd Place</Label>
                                <Input id="second-split" type="number" placeholder="25" />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="third-split" className="text-sm">3rd Place</Label>
                                <Input id="third-split" type="number" placeholder="15" />
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <Button size="lg" className="w-full">Create Battle</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
