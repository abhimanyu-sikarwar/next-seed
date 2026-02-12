import { Suspense } from 'react';
import { SignUpPageContent } from './SignUpPageContent';
import { Loader2 } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
      <Suspense fallback={
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
        </div>
      }>
        <SignUpPageContent />
      </Suspense>
    </div>
  )
}