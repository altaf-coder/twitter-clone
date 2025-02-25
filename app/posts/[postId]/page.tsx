"use client";
import Form from "@/components/Form";
import Header from "@/components/Header";
import CommentFeed from "@/components/posts/CommentFeed";
import PostItems from "@/components/posts/PostItems";
import usePost from "@/hooks/usePost";
import { useParams } from "next/navigation";
import React from "react";
import { ClipLoader } from "react-spinners";

const PostView = () => {
  type Params = {
    postId: string;
  };

  const params = useParams<Params>();
  const postId = params?.postId;
  const { data: fetchPost, isLoading } = usePost(postId as string);
  if (isLoading || !fetchPost) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="lightblue" size={80} />
      </div>
    );
  }
  return (
    <>
      <Header showBackArrow lable="Tweet" />
      <PostItems data={fetchPost} />
      <Form
        placeholder="Tweet your reply"
        isComment
        postId={postId as string}
      />
      <CommentFeed comments={fetchPost?.comments} />
    </>
  );
};

export default PostView;
