import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET as string, // make sure you set this in .env
};

// ✅ In NextAuth v5, you directly export GET and POST
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
