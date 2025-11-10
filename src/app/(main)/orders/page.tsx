'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/context/auth-context";
import type { Order, OrderStatus } from "@/lib/data";
import { orders as allOrders } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ChefHat, CircleCheck, CookingPot, ShoppingBag, Truck } from "lucide-react";
import { useEffect, useState } from "react";

const statusInfo: Record<OrderStatus, { icon: React.ElementType, text: string, color: string }> = {
    'Pending': { icon: ShoppingBag, text: 'Order Placed', color: 'bg-yellow-500' },
    'Preparing': { icon: CookingPot, text: 'Preparing', color: 'bg-orange-500' },
    'Ready for Pickup': { icon: ChefHat, text: 'Ready for Pickup', color: 'bg-blue-500' },
    'Completed': { icon: CircleCheck, text: 'Completed', color: 'bg-green-500' },
    'Cancelled': { icon: CircleCheck, text: 'Cancelled', color: 'bg-red-500' },
};

const statusFlow: OrderStatus[] = ['Pending', 'Preparing', 'Ready for Pickup', 'Completed'];

function OrderStatusTracker({ currentStatus }: { currentStatus: OrderStatus }) {
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (currentStatus === 'Cancelled') {
        return <p className="text-red-500 font-bold">This order has been cancelled.</p>
    }

    return (
        <div className="flex items-center justify-between w-full pt-4">
            {statusFlow.map((status, index) => {
                const isActive = index <= currentIndex;
                const isCurrent = index === currentIndex;
                const { icon: Icon, text } = statusInfo[status];

                return (
                    <div key={status} className="flex flex-col items-center text-center w-1/4 relative">
                        <div className={cn("h-10 w-10 rounded-full flex items-center justify-center transition-colors", isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                            <Icon className="h-5 w-5" />
                        </div>
                        <p className={cn("text-xs mt-2 font-medium", isCurrent ? "text-primary" : "text-muted-foreground")}>{text}</p>
                        {index < statusFlow.length - 1 && (
                             <div className={cn("absolute top-5 left-1/2 w-full h-0.5 ", isActive ? "bg-primary" : "bg-muted")} style={{transform: "translateX(50%)" }}></div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}


function OrderCard({ order }: { order: Order }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">Order #{order.id.slice(-6)}</CardTitle>
                        <CardDescription>{new Date(order.timestamp).toLocaleString()}</CardDescription>
                    </div>
                    <Badge variant={order.status === 'Completed' ? 'secondary' : 'default'} className="capitalize">{order.status}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    {order.items.map(item => (
                        <div key={item.menuId} className="flex justify-between items-center text-sm">
                            <p>{item.name} <span className="text-muted-foreground">x {item.qty}</span></p>
                            <p>₹{(item.price * item.qty).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                    <p>Total</p>
                    <p>₹{order.totalAmount.toFixed(2)}</p>
                </div>
                {order.status !== 'Completed' && order.status !== 'Cancelled' && (
                    <>
                        <Separator />
                        <OrderStatusTracker currentStatus={order.status} />
                    </>
                )}
            </CardContent>
        </Card>
    )
}

export default function OrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        if (user) {
            setOrders(allOrders.filter(o => o.userId === user.uid).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
        }
    }, [user]);

    // Simulate real-time updates for active orders
    useEffect(() => {
        const interval = setInterval(() => {
            setOrders(currentOrders => {
                return currentOrders.map(order => {
                    if (order.status !== 'Completed' && order.status !== 'Cancelled' && Math.random() > 0.8) {
                        const currentIndex = statusFlow.indexOf(order.status);
                        if (currentIndex < statusFlow.length - 1) {
                            return { ...order, status: statusFlow[currentIndex + 1] };
                        }
                    }
                    return order;
                });
            });
        }, 5000); // Check for updates every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const activeOrders = orders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled');
    const pastOrders = orders.filter(o => o.status === 'Completed' || o.status === 'Cancelled');

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">My Orders</h1>
                <p className="text-muted-foreground">Track your food's journey and view your order history.</p>
            </div>
            <Tabs defaultValue="active">
                <TabsList>
                    <TabsTrigger value="active">Active Orders</TabsTrigger>
                    <TabsTrigger value="history">Order History</TabsTrigger>
                </TabsList>
                <TabsContent value="active" className="mt-6">
                    {activeOrders.length > 0 ? (
                        <div className="space-y-4">
                            {activeOrders.map(order => <OrderCard key={order.id} order={order} />)}
                        </div>
                    ) : (
                        <p className="text-muted-foreground mt-4">You have no active orders.</p>
                    )}
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                    {pastOrders.length > 0 ? (
                        <div className="space-y-4">
                            {pastOrders.map(order => <OrderCard key={order.id} order={order} />)}
                        </div>
                    ) : (
                        <p className="text-muted-foreground mt-4">You have no past orders.</p>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
