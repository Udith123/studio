import { getUserById, getTransactionsForUser } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp, Gem } from "lucide-react";

export default function WalletPage() {
    // In a real app, this would come from the logged-in user context
    const userId = 'user-1'; 
    const user = getUserById(userId);
    const transactions = getTransactionsForUser(userId);

    if (!user) {
        notFound();
    }

    const xpToNextLevel = 500; // Mock data
    const xpProgress = (user.xp % xpToNextLevel) / xpToNextLevel * 100;

    // This would also come from the wallet collection in a real app
    const walletBalance = 480;

    return (
        <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">My Wallet</h1>
                <p className="mt-4 text-lg text-muted-foreground">Manage your earnings, deposits, and track your progress.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg">
                        <CardHeader>
                            <CardTitle>Wallet Balance</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-5xl font-bold">₹{walletBalance.toLocaleString()}</p>
                            <div className="flex gap-2 mt-6">
                                <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">Deposit ₹</Button>
                                <Button className="w-full" variant="secondary">Withdraw ₹</Button>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                         <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Gem className="w-5 h-5 text-blue-500" />
                                XP & Level
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-baseline">
                                <span className="font-bold text-2xl text-primary">{user.xp.toLocaleString()} XP</span>
                                <span className="text-lg font-semibold">{user.level}</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2.5 mt-2">
                                <div className="bg-blue-500 h-2.5 rounded-full" style={{width: `${xpProgress}%`}}></div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 text-right">{user.xp % xpToNextLevel} / {xpToNextLevel} to next level</p>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Transaction History</CardTitle>
                            <CardDescription>A record of your recent wallet activity.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {transactions.map(tx => (
                                        <TableRow key={tx.id}>
                                            <TableCell className="font-medium flex items-center gap-2">
                                                {tx.amount > 0 ? <ArrowUp className="w-4 h-4 text-green-500"/> : <ArrowDown className="w-4 h-4 text-red-500"/>}
                                                {tx.type}
                                            </TableCell>
                                            <TableCell className={cn(tx.amount > 0 ? "text-green-600" : "text-red-600")}>
                                                ₹{Math.abs(tx.amount).toLocaleString()}
                                            </TableCell>
                                            <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant={tx.status === 'Completed' ? 'default' : tx.status === 'Pending' ? 'secondary' : 'destructive'} 
                                                    className={cn(tx.status === 'Completed' && 'bg-green-100 text-green-800', tx.status === 'Pending' && 'bg-amber-100 text-amber-800')}>
                                                    {tx.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
