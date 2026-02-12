import { Suspense } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { AuthErrorContent } from './AuthErrorContent';

const errorMessages: Record<string, { title: string; description: string }> = {
  Configuration: {
    title: 'Server Configuration Error',
    description: 'There is a problem with the server configuration. Please contact support.'
  },
  AccessDenied: {
    title: 'Access Denied',
    description: 'You do not have permission to sign in with this account.'
  },
  Verification: {
    title: 'Verification Error',
    description: 'The verification token has expired or has already been used.'
  },
  Default: {
    title: 'Authentication Error',
    description: 'There was a problem signing you in. Please try again.'
  },
  OAuthCallback: {
    title: 'OAuth Error',
    description: 'There was an error during the OAuth authentication process. Please try again.'
  },
  BackendAuthError: {
    title: 'Authentication Server Error',
    description: 'Unable to connect to the authentication server. Please try again later.'
  }
};

function LoadingError() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-(var(--header-height)+var(--header-height)))]">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
            <CardTitle className="text-xl text-gray-700">Loading...</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}

export default function AuthErrorPage() {
  return (
    <Suspense fallback={<LoadingError />}>
      <AuthErrorContent errorMessages={errorMessages} />
    </Suspense>
  );
}