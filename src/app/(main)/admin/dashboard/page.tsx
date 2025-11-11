'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import type { Order, OrderStatus } from "@/lib/data";
import { orders as allOrders, users } from "@/lib/data";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const statusFlow: OrderStatus[] = ['Pending', 'Preparing', 'Ready for Pickup', 'Completed'];

export default function AdminDashboardPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [sortAsc, setSortAsc] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        // Initial load sorted by timestamp
        const sortedOrders = [...allOrders].sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );
        setOrders(sortedOrders);

        // Simulate new orders coming in
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const newOrder: Order = {
                    id: `order${Date.now()}`,
                    userId: 'user123',
                    items: [{ menuId: 'menu1', name: 'Pancakes', qty: 1, price: 80 }],
                    totalAmount: 80,
                    paymentMode: 'UPI',
                    status: 'Pending',
                    timestamp: new Date().toISOString(),
                };
                setOrders(prev => [newOrder, ...prev]);
                toast({
                    title: "New Order Received!",
                    description: `Order #${newOrder.id.slice(-6)} has been placed.`,
                });
            }
        }, 8000); // New order every 8 seconds on average

        return () => clearInterval(interval);
    }, [toast]);

    const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
        setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        toast({
            title: "Order Status Updated",
            description: `Order #${orderId.slice(-6)} is now '${newStatus}'.`
        });
    };

    const toggleSortOrder = () => {
        setSortAsc(!sortAsc);
        setOrders(prev => [...prev].sort((a,b) => {
            const timeA = new Date(a.timestamp).getTime();
            const timeB = new Date(b.timestamp).getTime();
            return sortAsc ? timeB - timeA : timeA - timeB;
        }));
    }

    const getUserName = (userId: string) => users.find(u => u.uid === userId)?.name || 'Unknown User';
    
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Order Dashboard</h1>
                <p className="text-muted-foreground">Manage incoming orders in real-time.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Orders</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[120px]">Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Items</TableHead>
                                <TableHead 
                                    className="cursor-pointer hover:bg-muted"
                                    onClick={toggleSortOrder}
                                >
                                    <div className="flex items-center gap-2">
                                        Time
                                        {sortAsc ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                                    </div>
                                </TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead className="w-[200px]">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map(order => (
                                <TableRow key={order.id} className={order.status === 'Pending' ? 'bg-primary/10' : ''}>
                                    <TableCell className="font-medium">#{order.id.slice(-6)}</TableCell>
                                    <TableCell>{getUserName(order.userId)}</TableCell>
                                    <TableCell>
                                        <ul className="list-disc list-inside">
                                            {order.items.map(item => <li key={item.menuId} className="text-sm truncate">{item.name} x{item.qty}</li>)}
                                        </ul>
                                    </TableCell>
                                    <TableCell>{new Date(order.timestamp).toLocaleTimeString()}</TableCell>
                                    <TableCell>₹{order.totalAmount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Select
                                            value={order.status}
                                            onValueChange={(newStatus: OrderStatus) => updateOrderStatus(order.id, newStatus)}
                                            disabled={order.status === 'Completed'}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Update status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {statusFlow.map(status => (
                                                    <SelectItem key={status} value={status}>
                                                        <Badge variant={status === order.status ? 'default' : 'secondary'} className="capitalize">{status}</Badge>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
