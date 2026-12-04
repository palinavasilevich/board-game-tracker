import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image ?? null;
      }
      // Called by unstable_update() after a profile edit: without this the
      // JWT keeps the old name/email/avatar until the next sign-in.
      if (trigger === "update" && session?.user) {
        const { name, email, image } = session.user;
        if (name !== undefined) token.name = name;
        if (email !== undefined) token.email = email;
        if (image !== undefined) token.picture = image;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name;
        session.user.image = token.picture as string | null;
      }
      return session;
    },
  },
  providers: [],
};
