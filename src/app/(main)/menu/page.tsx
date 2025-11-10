'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/context/cart-context";
import { getImageById, menuItems as allMenuItems } from "@/lib/data";
import type { MenuItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Heart, Plus } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const categories: MenuItem['category'][] = ['Breakfast', 'Lunch', 'Snacks', 'Drinks', 'Desserts'];

function MenuItemCard({ item, isFavorite, onToggleFavorite }: { item: MenuItem, isFavorite: boolean, onToggleFavorite: (id: string) => void }) {
  const { addToCart } = useCart();
  const image = getImageById(item.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0 relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={item.name}
            width={400}
            height={300}
            className="w-full h-48 object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
         <Button 
            size="icon" 
            variant="ghost"
            className={cn("absolute top-2 right-2 rounded-full h-8 w-8 bg-black/20 hover:bg-black/40", isFavorite ? "text-red-500" : "text-white")}
            onClick={() => onToggleFavorite(item.id)}
        >
            <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
        </Button>
        {!item.availability && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-bold text-lg">Unavailable</span>
            </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline mb-1">{item.name}</CardTitle>
        <p className="text-primary font-bold">₹{item.price.toFixed(2)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={() => addToCart(item)} disabled={!item.availability}>
          <Plus className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}


export default function MenuPage() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    const storedFavorites = localStorage.getItem('canteen-favorites');
    if (storedFavorites) {
      setFavorites(new Set(JSON.parse(storedFavorites)));
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      localStorage.setItem('canteen-favorites', JSON.stringify(Array.from(newFavorites)));
      return newFavorites;
    });
  };
  
  const MenuGrid = ({ filter }: { filter?: MenuItem['category'] }) => {
    const items = filter ? allMenuItems.filter(item => item.category === filter) : allMenuItems;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map(item => (
          <MenuItemCard key={item.id} item={item} isFavorite={favorites.has(item.id)} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Our Menu</h1>
        <p className="text-muted-foreground">Discover a variety of delicious options waiting for you.</p>
      </div>
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 h-auto">
          <TabsTrigger value="all">All</TabsTrigger>
          {categories.map(cat => (
            <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <MenuGrid />
        </TabsContent>
        {categories.map(cat => (
          <TabsContent key={cat} value={cat} className="mt-6">
            <MenuGrid filter={cat} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
