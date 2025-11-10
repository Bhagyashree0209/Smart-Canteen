'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/cart-context";
import { getImageById, menuItems as allMenuItems } from "@/lib/data";
import type { MenuItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Heart, Plus, SearchX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

function FavoriteItemCard({ item, onToggleFavorite }: { item: MenuItem, onToggleFavorite: (id: string) => void }) {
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
            className="absolute top-2 right-2 rounded-full h-8 w-8 bg-black/20 hover:bg-black/40 text-red-500"
            onClick={() => onToggleFavorite(item.id)}
        >
            <Heart className="h-5 w-5 fill-current" />
        </Button>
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

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [favoriteItems, setFavoriteItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('canteen-favorites');
    if (storedFavorites) {
      const ids = new Set<string>(JSON.parse(storedFavorites));
      setFavoriteIds(ids);
      const items = allMenuItems.filter(item => ids.has(item.id));
      setFavoriteItems(items);
    }
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favoriteIds);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavoriteIds(newFavorites);
    setFavoriteItems(allMenuItems.filter(item => newFavorites.has(item.id)));
    localStorage.setItem('canteen-favorites', JSON.stringify(Array.from(newFavorites)));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">My Favorites</h1>
        <p className="text-muted-foreground">Your hand-picked selection of the best dishes.</p>
      </div>
      {favoriteItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteItems.map(item => (
            <FavoriteItemCard key={item.id} item={item} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <SearchX className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold font-headline">No Favorites Yet</h2>
            <p className="text-muted-foreground max-w-md mx-auto mt-2">
                You haven't marked any items as favorites. Click the heart icon on any menu item to add it here.
            </p>
            <Button asChild className="mt-6">
                <Link href="/menu">Explore Menu</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
