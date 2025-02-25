import Form from "@/components/Form";
import Header from "@/components/Header";
import PostFeed from "@/components/posts/PostFeed";
import React from "react";
const Page = () => {
  return (
    <>
      <Header lable="Home" />
      <Form placeholder="What's Happening?" />
      <PostFeed />
    </>
  );
};

export default Page;
