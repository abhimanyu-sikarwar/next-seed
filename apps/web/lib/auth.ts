import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
// import Passkey from "next-auth/providers/passkey"
import CredentialsProvider from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";

export const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL;

// Helper function to refresh access token
async function refreshAccessToken(token: JWT) {
    try {
        const response = await fetch(`${BACKEND_URL}/api/auth/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token.backendAccessToken}`,
            },
            body: JSON.stringify({
                refreshToken: token.backendRefreshToken,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to refresh token');
        }

        const refreshedTokens = await response.json();

        return {
            ...token,
            backendAccessToken: refreshedTokens.tokens.accessToken,
            backendRefreshToken: refreshedTokens.tokens.refreshToken,
            backendAccessTokenExpires: Date.now() + 60 * 60 * 1000, // 1 hour
        };
    } catch (error) {
        console.error('Error refreshing access token:', error);
        return {
            ...token,
            error: 'RefreshAccessTokenError',
        };
    }
}

export const authOptions: NextAuthOptions = {
    providers: [
        GithubProvider({
            clientId: process.env.AUTH_GITHUB_ID!,
            clientSecret: process.env.AUTH_GITHUB_SECRET!,
        }),
        GoogleProvider({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
            authorization: {
                params: {
                    scope: "openid email profile",
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials) {
                if (!credentials) return null;
                
                try {
                    const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            email: credentials.email, 
                            password: credentials.password 
                        })
                    });
                    

                    if (!response.ok) {
                        return null;
                    }

                    const data = await response.json();
                    return {
                        ...data.user,
                        backendTokens: data.tokens
                    } as any;
                    // if (data.success && data.data.user && data.data.tokens) {
                    //     return {
                    //         id: data.data.user.id,
                    //         email: data.data.user.email,
                    //         name: data.data.user.name,
                    //         image: data.data.user.profilePicture,
                    //         subscription: data.data.user.subscription,
                    //         backendTokens: data.data.tokens
                    //     } as any;
                    // }
                    
                    return null;
                } catch (error) {
                    console.error('Credentials authorize error:', error);
                    return null;
                }
            }
        }),
        // Passkey({
        //     formFields: {
        //         email: {
        //             label: "Username",
        //             required: true,
        //             autocomplete: "username webauthn",
        //         },
        //     },
        // }),
    ],
    callbacks: {
        async jwt({ token, user, account }) {
            
            // Initial sign in
            if (account && user) {
                try {
                    if (account.provider === 'google') {
                        console.log('Processing Google sign-in');
                        
                        if (!account.id_token) {
                            console.error('No ID token received from Google');
                            return { ...token, error: 'NoIdToken' };
                        }

                        // Exchange Google ID token for backend tokens
                        const response = await fetch(`${BACKEND_URL}/api/auth/google`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                idToken: account.id_token
                            }),
                        });

                        if (!response.ok) {
                            console.error('Backend Google authentication failed');
                            return { ...token, error: 'BackendAuthError' };
                        }

                        const backendAuth = await response.json();
                        
                        if (!backendAuth.success || !backendAuth.data?.user) {
                            console.error('No user data received from backend');
                            return { ...token, error: 'NoUserData' };
                        }

                        return {
                            ...token,
                            backendAccessToken: backendAuth.data.tokens.accessToken,
                            backendRefreshToken: backendAuth.data.tokens.refreshToken,
                            backendAccessTokenExpires: Date.now() + 60 * 60 * 1000, // 1 hour
                            id: backendAuth.data.user.id,
                            name: backendAuth.data.user.name,
                            email: backendAuth.data.user.email,
                            subscription: backendAuth.data.user.subscription,
                            image: backendAuth.data.user.profilePicture || user.image,
                        };
                    } else if (account.provider === 'credentials') {
                        const credUser: any = user;
                        return {
                            ...token,
                            backendAccessToken: credUser.backendTokens.accessToken,
                            backendRefreshToken: credUser.backendTokens.refreshToken,
                            backendAccessTokenExpires: Date.now() + 60 * 60 * 1000,
                            id: credUser.id,
                            name: credUser.name,
                            email: credUser.email,
                            subscription: credUser.subscription,
                            image: credUser.image,
                        };
                    }
                } catch (error) {
                    return { ...token, error: 'BackendAuthError' };
                }
            }

            // Return previous token if the access token has not expired
            if (Date.now() < (token.backendAccessTokenExpires as number)) {
                return token;
            }

            // Access token has expired, try to update it
            return refreshAccessToken(token);
        },
        async session({ session, token }) {
            
            // Send properties to the client
            if (token) {
                session.user = {
                    ...session.user,
                    // id: token.id as string,
                    name: token.name as string,
                    email: token.email as string,
                    image: token.image as string,
                };
                
                // Add backend access token to session
                session.accessToken = token.backendAccessToken as string;
                session.error = token.error as string | undefined;
            }
            return session;
        },
        async signIn({ user, account }) {

            // For Google OAuth, we handle the backend integration in the JWT callback
            if (account?.provider === 'google') {
                return !!account.id_token;
            }
            
            // For credentials, user is already validated in authorize
            if (account?.provider === 'credentials') {
                return true;
            }
            
            return false;
        },
        async redirect({ url, baseUrl }) {
            // Allows relative callback URLs
            if (url.startsWith("/")) return `${baseUrl}${url}`;
            // Allows callback URLs on the same origin
            else if (new URL(url).origin === baseUrl) return url;
            return baseUrl;
        }
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error',
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 24 * 60 * 60, // 24 hours
    },
    secret: process.env.NEXTAUTH_SECRET,
    debug: process.env.NODE_ENV === 'development',
};