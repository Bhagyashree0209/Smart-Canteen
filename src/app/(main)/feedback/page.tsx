'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { useState } from "react";

const StarRating = ({ rating, setRating }: { rating: number, setRating: (r: number) => void }) => {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={cn(
                        "h-8 w-8 cursor-pointer transition-colors",
                        star <= rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
                    )}
                    onClick={() => setRating(star)}
                />
            ))}
        </div>
    );
};

export default function FeedbackPage() {
    const [rating, setRating] = useState(0);
    const [message, setMessage] = useState('');
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) {
            toast({
                variant: 'destructive',
                title: "Incomplete Feedback",
                description: "Please select a star rating."
            });
            return;
        }
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            console.log({ rating, message });
            toast({
                title: "Feedback Submitted",
                description: "Thank you for helping us improve!",
            });
            setRating(0);
            setMessage('');
            setIsSubmitting(false);
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Share Your Feedback</h1>
                <p className="text-muted-foreground">We'd love to hear about your experience.</p>
            </div>
            <Card className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Rate Our Service</CardTitle>
                        <CardDescription>Your opinion matters to us.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-col items-center space-y-2">
                           <p className="text-sm font-medium">How would you rate your overall experience?</p>
                           <StarRating rating={rating} setRating={setRating} />
                        </div>
                        <div className="space-y-2">
                           <label htmlFor="message" className="text-sm font-medium">Any comments or suggestions?</label>
                           <Textarea 
                                id="message"
                                placeholder="Tell us what you think..." 
                                value={message}
                                onChange={e => setMessage(e.target.value)}
                                rows={5}
                            />
                        </div>
                    </CardContent>
                    <div className="p-6 pt-0">
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
