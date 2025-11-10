'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { users } from '@/lib/data';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        // In a real app, this would call a signup function from an auth context.
        // For this demo, we'll just log it and redirect.
        console.log("Signing up:", { name, email, password });
        
        // Mock adding user and "logging in"
        const newUser = {
            uid: `user${Date.now()}`,
            name,
            email,
            role: 'user' as const,
            avatarId: 'user-avatar-1',
        };
        users.push(newUser);
        localStorage.setItem('canteen-user', JSON.stringify(newUser));

        alert("Signup successful! You are now logged in.");
        router.push("/dashboard");
    };

    return (
        <Card className="w-full max-w-md">
            <form onSubmit={handleSignup}>
                <CardHeader>
                    <CardTitle>Create an Account</CardTitle>
                    <CardDescription>Enter your details to get started with CanteenConnect.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="john.doe@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm Password</Label>
                        <Input id="confirm-password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                    </div>
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-4">
                    <Button type="submit" className="w-full">Create Account</Button>
                    <div className="text-center text-sm text-muted-foreground">
                        Already have an account? <Link href="/login" className="text-primary underline">Sign in</Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
