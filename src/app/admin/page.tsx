
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, Users, Wallet } from "lucide-react";

export default function AdminDashboardPage() {
    const stats = [
        { title: "Active Battles", value: "4", icon: Swords },
        { title: "Total Users", value: "1,254", icon: Users },
        { title: "Total Transactions", value: "₹54,320", icon: Wallet },
    ];
    
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map(stat => (
            <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
            </Card>
        ))}
      </div>

       <div className="mt-8">
            <h2 className="text-2xl font-bold font-headline mb-4">Moderation Tools</h2>
            <Card>
                <CardContent className="p-6">
                    <p className="text-muted-foreground">Moderation features (approve/reject submissions, view reports) will be available here.</p>
                </CardContent>
            </Card>
       </div>

    </div>
  );
}
