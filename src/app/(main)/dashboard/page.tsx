'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { BookMarked, ChefHat, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && user?.role === 'admin') {
            router.replace('/admin/dashboard');
        }
    }, [user, loading, router]);
    
    if (loading || !user || user.role === 'admin') {
        return <div className="flex h-full items-center justify-center">Loading...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Hello, {user.name}!</h1>
                    <p className="text-muted-foreground">Ready to order something delicious?</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Explore the Menu</CardTitle>
                        <UtensilsCrossed className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            Browse our wide range of dishes from breakfast to dessert.
                        </CardDescription>
                    </CardContent>
                    <div className="p-6 pt-0">
                        <Button asChild className="w-full">
                            <Link href="/menu">Go to Menu</Link>
                        </Button>
                    </div>
                </Card>

                <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Track Your Orders</CardTitle>
                        <ChefHat className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            See the real-time status of your active orders and view your history.
                        </CardDescription>
                    </CardContent>
                     <div className="p-6 pt-0">
                        <Button asChild className="w-full">
                            <Link href="/orders">View My Orders</Link>
                        </Button>
                    </div>
                </Card>

                <Card className="hover:border-primary/50 hover:shadow-lg transition-all">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Your Favorites</CardTitle>
                        <BookMarked className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <CardDescription>
                            Quickly re-order your favorite items from the menu.
                        </CardDescription>
                    </CardContent>
                     <div className="p-6 pt-0">
                        <Button asChild className="w-full">
                            <Link href="/favorites">See Favorites</Link>
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
