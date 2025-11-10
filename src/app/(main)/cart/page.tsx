'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/context/cart-context";
import { getImageById, getMenuItem, orders } from "@/lib/data";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [paymentMode, setPaymentMode] = useState<'Cash' | 'UPI'>('Cash');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();
  const qrCodeImage = getImageById('qr-code');

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    // Simulate API call
    setTimeout(() => {
      // Mock order creation
      const newOrder = {
        id: `order${Date.now()}`,
        userId: user!.uid,
        items: cartItems,
        totalAmount: cartTotal,
        paymentMode: paymentMode,
        status: 'Pending' as const,
        timestamp: new Date().toISOString(),
      };
      orders.unshift(newOrder); // Add to the beginning of the mock data array
      
      toast({
        title: "Order Placed!",
        description: "Your order has been sent to the canteen. You can track it in 'My Orders'.",
      });
      clearCart();
      router.push('/orders');
      setIsPlacingOrder(false);
    }, 1500);
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-4 border-2 border-dashed rounded-lg">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold font-headline">Your Cart is Empty</h2>
        <p className="text-muted-foreground max-w-md mx-auto mt-2">
          Looks like you haven't added anything to your cart yet. Let's find something tasty!
        </p>
        <Button asChild className="mt-6">
          <Link href="/menu">Browse Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Your Cart</h1>
        <p className="text-muted-foreground">Review your items and proceed to checkout.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px] hidden md:table-cell">Image</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-center">Quantity</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartItems.map(item => {
                    const menuItem = getMenuItem(item.menuId);
                    const image = menuItem ? getImageById(menuItem.imageId) : null;
                    return (
                      <TableRow key={item.menuId}>
                        <TableCell className="hidden md:table-cell">
                          {image && <Image src={image.imageUrl} alt={item.name} width={64} height={48} className="rounded-md object-cover" data-ai-hint={image.imageHint}/>}
                        </TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.menuId, item.qty - 1)}><Minus className="h-4 w-4" /></Button>
                            <Input type="number" value={item.qty} readOnly className="w-14 h-8 text-center" />
                            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.menuId, item.qty + 1)}><Plus className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">₹{(item.price * item.qty).toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.menuId)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & Charges</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>

              <div className="space-y-2 pt-4">
                <Label>Payment Method</Label>
                <RadioGroup defaultValue="Cash" onValueChange={(value: 'Cash' | 'UPI') => setPaymentMode(value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Cash" id="cash" />
                    <Label htmlFor="cash">Pay with Cash</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="UPI" id="upi" />
                    <Label htmlFor="upi">Pay with UPI</Label>Shore
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter>
              {paymentMode === 'Cash' ? (
                <Button className="w-full" onClick={handlePlaceOrder} disabled={isPlacingOrder}>
                  {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
                </Button>
              ) : (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full">Proceed to Pay</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Scan to Pay</DialogTitle>
                      <DialogDescription>
                        Scan the QR code with your UPI app to complete the payment of ₹{cartTotal.toFixed(2)}. This is a demo.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center p-4">
                      {qrCodeImage && <Image src={qrCodeImage.imageUrl} alt="QR Code" width={256} height={256} data-ai-hint={qrCodeImage.imageHint} />}
                    </div>
                    <Button onClick={handlePlaceOrder} disabled={isPlacingOrder}>
                      {isPlacingOrder ? 'Confirming...' : 'I have Paid, Place Order'}
                    </Button>
                  </DialogContent>
                </Dialog>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
