"use client";
import React from "react";
import "./globals.css";
import Layout from "@/components/Layout";
import LoginModel from "@/components/models/LoginModel";
import RegisterModel from "@/components/models/RegisterModel";
import { Toaster } from "react-hot-toast";
import { SessionProvider } from "next-auth/react";
import EditModel from "@/components/models/EditModel";
import PostFeed from "@/components/posts/PostFeed";
// import Model from '@/components/Model'
export default function RootLayout({
  children,
  session,
}: {
  children: React.ReactNode;
  session: any;
}) {
  return (
    <SessionProvider session={session}>
      <html>
        <body>
          {/* <Model actionLabel='Submit' isOpen title='Test Model'/> */}
          <Toaster />
          <EditModel />
          <RegisterModel />
          <LoginModel />
          {/* <PostFeed /> */}
          <Layout>{children}</Layout>
        </body>
      </html>
    </SessionProvider>
  );
}
