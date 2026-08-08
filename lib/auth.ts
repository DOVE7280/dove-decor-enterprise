import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};