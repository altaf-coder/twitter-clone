import bcrypt from "bcrypt";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "@/libs/prismadb";
import { NextApiRequest, NextApiResponse } from "next";

export default function authHandler(req: NextApiRequest, res: NextApiResponse) {
  return NextAuth(req, res, {
    adapter: PrismaAdapter(prisma),
    providers: [
      CredentialsProvider({
        id: "credentials",
        name: "Credentials",
        credentials: {
          email: { label: "Email", type: "email" },
          password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
          console.log(credentials);
          if (!credentials?.email || !credentials?.password) {
            throw new Error("Email and password required");
          }

          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user || !user.hashedPassword) {
            throw new Error("Email does not exist");
          }

          const isCorrect = await bcrypt.compare(
            credentials.password,
            user.hashedPassword
          );
          if (!isCorrect) {
            throw new Error("Incorrect password");
          }

          return user;
        },
      }),
    ],
    debug: process.env.NODE_ENV === "development",
    session: { strategy: "jwt" },
    jwt: {
      secret: process.env.NEXTAUTH_JWT_SECRET,
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
      signIn: "/auth/signin", // Custom sign-in page
      error: "/auth/error", // Custom error page
    },
  });
}
