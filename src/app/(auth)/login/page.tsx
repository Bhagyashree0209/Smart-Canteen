'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const { login, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Pre-fill for convenience when role changes, but allow user to edit.
    if (role === 'user') {
        setEmail('user@example.com');
        setPassword('password123');
    } else if (role === 'admin') {
        setEmail('admin@example.com');
        setPassword('password123');
    }
}, [role]);


  useEffect(() => {
    if (!loading && user) {
      router.replace(user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
    }
  }, [user, loading, router]);

  const handleLogin = () => {
    if (email && password) {
      login(email, role);
    } else {
      alert("Please enter email and password.");
    }
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }
  
  const LoginForm = ({ roleType }: { roleType: 'user' | 'admin' }) => (
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`${roleType}-email`}>Email</Label>
        <Input 
          id={`${roleType}-email`} 
          type="email" 
          placeholder="user@example.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${roleType}-password`}>Password</Label>
        <Input 
          id={`${roleType}-password`} 
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
      </div>
    </CardContent>
  );

  return (
    <Tabs defaultValue="user" className="w-full max-w-md" onValueChange={(value) => setRole(value as 'user' | 'admin')}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="user">Student / Staff</TabsTrigger>
        <TabsTrigger value="admin">Administrator</TabsTrigger>
      </TabsList>
      <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
        <TabsContent value="user">
          <Card>
            <CardHeader>
              <CardTitle>Welcome Back!</CardTitle>
              <CardDescription>Sign in to your student or staff account to place an order.</CardDescription>
            </CardHeader>
            <LoginForm roleType="user" />
            <CardFooter className="flex-col items-stretch gap-4">
              <Button type="submit" className="w-full">Sign In</Button>
              <div className="text-center text-sm text-muted-foreground">
                Don't have an account? <Link href="/signup" className="text-primary underline">Sign up</Link>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="admin">
          <Card>
            <CardHeader>
              <CardTitle>Admin Access</CardTitle>
              <CardDescription>Sign in to manage the canteen system.</CardDescription>
            </CardHeader>
            <LoginForm roleType="admin" />
            <CardFooter>
              <Button type="submit" className="w-full">Sign In as Admin</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </form>
    </Tabs>
  );
}
