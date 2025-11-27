// lib/auth.js
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions = {
    providers: [
        // GoogleProvider({
        //     clientId: process.env.GOOGLE_CLIENT_ID,
        //     clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        // }),
        CredentialsProvider({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' }
            },
            async authorize(credentials) {
                // Demo users
                const users = [
                    { id: '1', email: 'demo@example.com', password: 'password', name: 'Demo User' }
                ];

                const user = users.find(u => u.email === credentials.email && u.password === credentials.password);

                if (user) {
                    return { id: user.id, name: user.name, email: user.email };
                }
                return null;
            }
        })
    ],
    callbacks: {
        async session({ session, token }) {
            if (token) {
                session.user.id = token.sub;
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/login',
    },
};

