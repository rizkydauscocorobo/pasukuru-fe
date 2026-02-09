import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
    signOut: "/signout",
    // verifyRequest: "/signin/magic-link-signin",
    // error: "/api/auth/error",
  },
  secret: process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 hours
    updateAge: 12 * 60 * 60, // 12 hours
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          console.error("Missing credentials");
          return null;
        }

        try {
          const backendUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
          if (!backendUrl) {
            console.error("NEXT_PUBLIC_BACKEND_API_URL is not set");
            return null;
          }

          console.log(
            "Attempting authentication with backend:",
            `${backendUrl}/auth/user/login`
          );

          // Use the backend API endpoint for authentication
          const res = await fetch(`${backendUrl}/auth/user/login`, {
            method: "POST",
            body: JSON.stringify({
              email: credentials.username, // Using username field for email
              password: credentials.password,
            }),
            headers: { "Content-Type": "application/json" },
          });

          console.log("Backend response status:", res.status);

          if (!res.ok) {
            const errorText = await res.text();
            console.error(
              "Backend authentication failed:",
              res.status,
              errorText
            );
            return null;
          }

          const data = await res.json();
          console.log("Backend returned user:", data);

          // Return user object with required fields
          if (data && data.user.id) {
            return {
              id: data.user.id,
              name: data.user.name || data.user.username,
              email: data.user.email,
              type: data.user.type,
              access_token: data.access_token,
            };
          } else {
            console.error("Invalid user object returned from backend:", data);
          }
        } catch (error) {
          console.error("Authentication error:", error);
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      // Persist the OAuth access_token to the token right after signin
      if (account) {
        token.accessToken = account.access_token;
      }

      // Store user data from credentials provider
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;

        // Store access_token from credentials provider
        if ((user as any).access_token) {
          token.accessToken = (user as any).access_token;
        }

        // Store additional user properties
        if ((user as any).type) {
          token.type = (user as any).type;
        }
      }

      return token;
    },
    async session({ session, token }) {
      // Send properties to the client
      if (token) {
        session.user.id = token.id as string;
        session.user.name = token.name;
        session.user.email = token.email;
        session.accessToken = token.accessToken as string;

        // Add additional user properties to session
        if (token.type) {
          (session.user as any).type = token.type;
        }
      }

      return session;
    },
  },
};

const handler = NextAuth(authOptions);

// Export handlers for App Router
export { handler as GET, handler as POST };
