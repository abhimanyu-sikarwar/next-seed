import { signOut, signIn, useSession } from "next-auth/react";
import { AuthContextType, AuthProvider } from "./auth-context";
import { useRouter } from "next/navigation";
import { useCallback } from "react";


export function AuthProviderWrapper({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();

    const handleSignOut = useCallback(async () => {
        try {
            await signOut({
                redirect: false,
            });
            router.push('/');
        } catch (error) {
            console.error('Sign out error:', error);
            throw error;
        }
    }, [router]);

    const handleSignIn = useCallback(async () => {
        try {
            await signIn();
            // router.push('/');
        } catch (error) {
            console.error('Sign in error:', error);
            throw error;
        }
    }, []);

    const authValue: AuthContextType = {
        user: session?.user ? {
            id: session.user.email || '',
            name: session.user.name,
            email: session.user.email,
            image: session.user.image,
        } : null,
        status: status === 'loading' ? 'loading' : session?.user ? 'authenticated' : 'unauthenticated',
        signIn: handleSignIn,
        signOut: handleSignOut,
    };

    return (
        <AuthProvider value={authValue}>
            {children}
        </AuthProvider>
    );
}