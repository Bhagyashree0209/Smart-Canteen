'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { orders as allOrders } from "@/lib/data";
import { CookingPot, DollarSign, ListOrdered, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import type { ChartConfig } from "@/components/ui/chart";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

export default function AdminReportsPage() {

    const reportData = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todaysOrders = allOrders.filter(o => new Date(o.timestamp) >= today);
        const completedOrdersToday = todaysOrders.filter(o => o.status === 'Completed');
        const totalRevenueToday = completedOrdersToday.reduce((sum, o) => sum + o.totalAmount, 0);

        const itemFrequency = todaysOrders.flatMap(o => o.items).reduce((acc, item) => {
            acc[item.name] = (acc[item.name] || 0) + item.qty;
            return acc;
        }, {} as Record<string, number>);

        const mostOrderedItems = Object.entries(itemFrequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, orders]) => ({ name, orders }));
            
        return {
            totalOrdersToday: todaysOrders.length,
            completedOrdersToday: completedOrdersToday.length,
            totalRevenueToday,
            mostOrderedItems,
        };
    }, []);

    const chartConfig = {
      orders: {
        label: "Orders",
        color: "hsl(var(--primary))",
      },
    } satisfies ChartConfig

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
                <p className="text-muted-foreground">Insights into today's canteen performance.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Orders Today</CardTitle>
                        <ListOrdered className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{reportData.totalOrdersToday}</div>
                        <p className="text-xs text-muted-foreground">Total orders placed since midnight</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed Orders Today</CardTitle>
                        <CookingPot className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{reportData.completedOrdersToday}</div>
                        <p className="text-xs text-muted-foreground">Number of orders served today</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue Today</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{reportData.totalRevenueToday.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">From completed orders</p>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Today's Most Popular Items
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {reportData.mostOrderedItems.length > 0 ? (
                        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                            <BarChart accessibilityLayer data={reportData.mostOrderedItems}>
                                 <XAxis
                                    dataKey="name"
                                    tickLine={false}
                                    tickMargin={10}
                                    axisLine={false}
                                    tickFormatter={(value) => value.slice(0, 15) + (value.length > 15 ? "..." : "")}
                                />
                                <YAxis />
                                <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
                                <Bar dataKey="orders" fill="hsl(var(--primary))" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    ) : (
                        <p className="text-muted-foreground">No orders have been placed today to generate a report.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
