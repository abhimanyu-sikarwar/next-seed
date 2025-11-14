import { Suspense } from 'react';
import { SignInPageContent } from './SignInPageContent';

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center h-full min-h-screen">
      <div className="w-full max-w-md">
        <Suspense fallback={null}>
          <SignInPageContent />
        </Suspense>
      </div>
    </div>
  );
}