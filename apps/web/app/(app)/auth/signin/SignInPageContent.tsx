'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { signIn as nextAuthSignIn } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Github, GithubIcon, GoalIcon, KeyRound, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/components/auth-context';
import { cn } from '@/lib/utils';
// import { cn, Github, Google } from '@workspace/utils';

export function SignInPageContent({
    className,
    ...props
}: React.ComponentPropsWithoutRef<"div">) {

    const { status } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [currentSignLoading, setCurrentSignLoading] = useState<'cred' | 'google' | 'apple' | 'github' | null>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const callbackUrl = searchParams.get('callbackUrl') || '/';
    const authError = searchParams.get('error');

    useEffect(() => {
        if (status === 'authenticated') {
            router.push(callbackUrl);
        }
        if (authError) {
            switch (authError) {
                case 'OAuthCallback':
                    setError('Google authentication failed. Please check your configuration or try again.');
                    break;
                case 'Configuration':
                    setError('Authentication service is misconfigured. Please contact support.');
                    break;
                case 'BackendAuthError':
                    setError('Failed to connect to authentication server. Please try again.');
                    break;
                default:
                    setError('Authentication failed. Please try again.');
            }
        }
    }, [status, router, callbackUrl, authError]);

    const handleProviderSignIn = async (provider: 'google' | 'apple' | 'github') => {
        setCurrentSignLoading(provider);
        setError(null);

        try {
            const result = await nextAuthSignIn(provider, {
                callbackUrl,
                redirect: false,
            });

            if (result?.error) {
                setError(`Google authentication failed: ${result.error}`);
            } else if (result?.url) {
                router.push(result.url);
            }
        } catch (error) {
            console.error('Google sign in error:', error);
            setError('An unexpected error occurred with Google sign in. Please try again.');
        } finally {
            setCurrentSignLoading(null);
        }
    };

    const handleCredentialsSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setCurrentSignLoading('cred');
        setError(null);

        if (!email || !password) {
            setError('Please enter both email and password.');
            setCurrentSignLoading(null);
            return;
        }

        try {
            const result = await nextAuthSignIn('credentials', {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError('Invalid credentials. Please check your email and password.');
            } else if (result?.ok) {
                router.push(callbackUrl);
            } else {
                setError('Login failed. Please try again.');
            }
        } catch (error) {
            console.error('Credentials sign in error:', error);
            setError('An unexpected error occurred. Please try again.');
        } finally {
            setCurrentSignLoading(null);
        }
    };

    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
            </div>
        );
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Sign in to your account</CardTitle>
                    <CardDescription>
                        Welcome back! Please sign in to continue
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {error && (
                        <div className="mb-6 p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                            {error}
                        </div>
                    )}

                    {/* Google Sign In */}
                    <div className="grid gap-6">
                        <div className="flex flex-col gap-4">
                            <Button
                                variant="outline"
                                className="w-full h-12"
                                onClick={() => { handleProviderSignIn('google') }}
                                disabled={!!currentSignLoading}
                            >
                                {currentSignLoading === 'google' ? (
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                ) : (
                                    <GoalIcon className="size-5" />
                                )}
                                Continue with Google
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full h-12"
                                onClick={() => { handleProviderSignIn('github') }}
                                disabled={!!currentSignLoading}
                            >
                                {currentSignLoading === 'github' ? (
                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                ) : (
                                    <GithubIcon className="size-5" />
                                )}
                                Continue with Github
                            </Button>
                        </div>

                        {/* Divider */}
                        <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                            <span className="relative z-10 bg-background px-2 text-muted-foreground">
                                Or continue with
                            </span>
                        </div>

                        {/* Email/Password Form */}
                        <form onSubmit={handleCredentialsSignIn} className="space-y-4">
                            <div>
                                <Label htmlFor="email">Email address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={!!currentSignLoading}
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={!!currentSignLoading}
                                    className="mt-1"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-12"
                                disabled={!!currentSignLoading}
                            >
                                {currentSignLoading === 'cred' ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    'Sign in'
                                )}
                            </Button>
                        </form>
                    </div>


                    {/* Sign up link */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link href="/auth/signup" className="text-purple-600 hover:text-purple-500 font-medium">
                                Sign up here
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>

            <div className="text-center text-xs text-gray-500">
                By signing in, you agree to our{' '}
                <Link href="/terms" className="underline hover:text-gray-700">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="underline hover:text-gray-700">Privacy Policy</Link>.
            </div>
        </div>
    );
}