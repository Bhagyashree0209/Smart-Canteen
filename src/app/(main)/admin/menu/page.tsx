'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import type { MenuItem } from "@/lib/data";
import { menuItems as allMenuItems } from "@/lib/data";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

const MenuForm = ({ item, onSave, onCancel }: { item?: MenuItem, onSave: (item: MenuItem) => void, onCancel: () => void }) => {
    const [name, setName] = useState(item?.name || '');
    const [price, setPrice] = useState(item?.price || 0);
    const [category, setCategory] = useState(item?.category || 'Snacks');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: MenuItem = {
            id: item?.id || `menu${Date.now()}`,
            name,
            price,
            category: category as MenuItem['category'],
            availability: item?.availability || true,
            imageId: item?.imageId || 'snacks-1', // Default image
        };
        onSave(newItem);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="price" className="text-right">Price (₹)</Label>
                    <Input id="price" type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">Category</Label>
                     <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Breakfast">Breakfast</SelectItem>
                            <SelectItem value="Lunch">Lunch</SelectItem>
                            <SelectItem value="Snacks">Snacks</SelectItem>
                            <SelectItem value="Drinks">Drinks</SelectItem>
                            <SelectItem value="Desserts">Desserts</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Image</Label>
                    <Button variant="outline" type="button" className="col-span-3">Upload Image (Demo)</Button>
                </div>
            </div>
            <DialogFooter>
                <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
                <Button type="submit">Save</Button>
            </DialogFooter>
        </form>
    );
};

export default function AdminMenuPage() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>(allMenuItems);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MenuItem | undefined>(undefined);
    const { toast } = useToast();

    const handleSaveItem = (item: MenuItem) => {
        const isEditing = menuItems.some(i => i.id === item.id);
        if (isEditing) {
            setMenuItems(menuItems.map(i => i.id === item.id ? item : i));
            toast({ title: "Item Updated", description: `${item.name} has been updated.` });
        } else {
            setMenuItems([item, ...menuItems]);
            toast({ title: "Item Added", description: `${item.name} has been added to the menu.` });
        }
        closeDialog();
    };

    const handleDeleteItem = (itemId: string) => {
        if(window.confirm("Are you sure you want to delete this item?")){
            const itemName = menuItems.find(i => i.id === itemId)?.name;
            setMenuItems(menuItems.filter(i => i.id !== itemId));
            toast({ variant: 'destructive', title: "Item Deleted", description: `${itemName} has been removed from the menu.` });
        }
    };
    
    const toggleAvailability = (itemId: string, availability: boolean) => {
        setMenuItems(menuItems.map(i => i.id === itemId ? {...i, availability} : i));
    };

    const openDialog = (item?: MenuItem) => {
        setEditingItem(item);
        setIsDialogOpen(true);
    };

    const closeDialog = () => {
        setEditingItem(undefined);
        setIsDialogOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Menu Management</h1>
                    <p className="text-muted-foreground">Add, edit, or remove canteen menu items.</p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={() => openDialog()}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</DialogTitle>
                        </DialogHeader>
                        <MenuForm item={editingItem} onSave={handleSaveItem} onCancel={closeDialog} />
                    </DialogContent>
                </Dialog>
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Availability</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {menuItems.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>{item.category}</TableCell>
                                    <TableCell>₹{item.price.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Switch
                                            checked={item.availability}
                                            onCheckedChange={(checked) => toggleAvailability(item.id, checked)}
                                        />
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => openDialog(item)}>
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteItem(item.id)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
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
