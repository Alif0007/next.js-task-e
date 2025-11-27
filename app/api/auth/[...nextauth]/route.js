import NextAuth from 'next-auth';
import { authOptions } from '../../../../lib/auth';





// const authOptions = {
//     providers: [
//         GoogleProvider({
//             clientId: process.env.GOOGLE_CLIENT_ID,
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//         }),
//         CredentialsProvider({
//             name: 'credentials',
//             credentials: {
//                 email: { label: 'Email', type: 'email' },
//                 password: { label: 'Password', type: 'password' }
//             },
//             async authorize(credentials) {
//                 // Demo users - in real app, check against database
//                 const users = [
//                     { id: '1', email: 'demo@example.com', password: 'password', name: 'Demo User' }
//                 ];

//                 const user = users.find(u => u.email === credentials.email && u.password === credentials.password);

//                 if (user) {
//                     return { id: user.id, name: user.name, email: user.email };
//                 }
//                 return null;
//             }
//         })
//     ],
//     callbacks: {
//         async session({ session, token }) {
//             session.user.id = token.sub;
//             return session;
//         },
//     },
//     pages: {
//         signIn: '/auth/login',
//     },
// };

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };