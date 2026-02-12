'use client';

import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface AuthErrorContentProps {
  errorMessages: Record<string, { title: string; description: string }>;
}

export function AuthErrorContent({ errorMessages }: AuthErrorContentProps) {
  const searchParams = useSearchParams();
  const error = searchParams.get('error') || 'Default';
  
  const errorInfo = errorMessages[error] || errorMessages.Default;

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-(var(--header-height)+var(--header-height)))]">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl text-red-700">{errorInfo?.title || 'Authentication Error'}</CardTitle>
            <CardDescription className="text-red-600">
              {errorInfo?.description || 'An unexpected error occurred during authentication.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error === 'Configuration' && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-sm text-yellow-700">
                  If you are the administrator, please check your authentication provider configuration.
                </p>
              </div>
            )}
            
            <div className="flex flex-col gap-3">
              <Button asChild className="w-full">
                <Link href="/auth/signin">Try Again</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/">Go Home</Link>
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-500">
                Need help?{' '}
                <Link href="/support" className="text-purple-600 hover:text-purple-500">
                  Contact Support
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}