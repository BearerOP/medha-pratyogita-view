import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const allowedEmails = JSON.parse(process.env.ALLOWED_EMAILS || "[]");

export const { handlers, signIn, signOut, auth } = NextAuth({
    trustHost: true,
    providers: [
        Google({
            clientId: process.env.CLIENT_ID!,
            clientSecret: process.env.CLIENT_SECRET!,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            // Check if the user's email is in the allowed list
            if (user.email && allowedEmails.includes(user.email)) {
                return true;
            }
            // Redirect to unauthorized page if email is not allowed
            return "/unauthorized";
        },
        async session({ session, token }) {
            return session;
        },
        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
    },
    pages: {
        signIn: "/",
        error: "/unauthorized",
    },
});
