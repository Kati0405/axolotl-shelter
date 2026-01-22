import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { getCollection } from '@/lib/db';
import { getRoleForEmail } from '@/lib/admin';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!;

const authOptions: NextAuthOptions = {
    session: {
        strategy: 'jwt',
    },
    providers: [
        GoogleProvider({
            clientId: GOOGLE_CLIENT_ID,
            clientSecret: GOOGLE_CLIENT_SECRET,
        }),
    ],
    pages: {
        signIn: '/login',
    },
    callbacks: {
        async signIn({ account, profile }) {

            if (!profile?.email) {
                return false;
            }
            const email = profile.email as string;
            const role = getRoleForEmail(email);
            console.log('SIGNIN EMAIL =', email);
            console.log('SIGNIN ROLE  =', role);
            const collection = await getCollection('users');
            await collection.updateOne(
                { email },
                {
                    $setOnInsert: {
                        email
                    },
                    $set: {
                        name: profile.name,
                        role
                    },
                },
                { upsert: true }
            );
            return true;
        },

        async jwt({ token }) {
            if (!token.email) return token;
            const collection = await getCollection('users');
            const dbUser = await collection.findOne({
                email: token.email,
            }) as { role?: string } | null;

            if (dbUser?.role) {
                (token as { role?: string }).role = dbUser.role;
            } else {
                (token as { role?: string }).role = 'user';
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                const userWithRole = session.user as { role?: string } & typeof session.user;
                userWithRole.role = (token as { role?: string }).role || 'user';
            }
            return session;
        },
    }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST }; 