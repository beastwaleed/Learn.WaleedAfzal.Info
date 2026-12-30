import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { User, type UserRole } from "@/models/User";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        try {
          await connectDB();
        } catch {
          return null;
        }
        const user = await User.findOne({
          email: parsed.data.email.toLowerCase(),
        }).select("+passwordHash");

        if (!user || !user.isActive) return null;

        const isValid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash
        );
        if (!isValid) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: UserRole }).role ?? "customer";
      }

      // Keep the role in sync with the database on every request.
      // This fixes stale sessions after a role change (for example, making
      // a user an admin in MongoDB).
      if (token.id) {
        try {
          await connectDB();
          const dbUser = await User.findById(token.id)
            .select("role isActive")
            .lean();
          if (dbUser && dbUser.isActive) {
            token.role = (dbUser.role as UserRole) ?? "customer";
          } else {
            token.role = "customer";
          }
        } catch {
          // Keep the existing token role if the database is unavailable.
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as { role?: UserRole }).role =
          (token.role as UserRole) ?? "customer";
      }
      return session;
    },
  },
});
