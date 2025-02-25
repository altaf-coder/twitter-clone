// interface PostFeedProps {
//   userId?: string;
// }
// import usePosts from "@/hooks/usePosts";
// import PostItems from "./PostItems";
// import axios from "axios";

// const PostFeed: React.FC<PostFeedProps> = ({ userId }) => {
//   const { data: posts = [] } = usePosts(userId);

//   return (
//     <>
//       {posts.map((post: Record<string, any>) => (
//         <PostItems userId={userId} key={post.id} data={post} />
//       ))}
//     </>
//   );
// };

// export default PostFeed;

// // components/PostFeed.tsx
"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import PostItems from "./PostItems";

interface PostFeedProps {
  userId?: string;
}

const PostFeed: React.FC<PostFeedProps> = ({ userId }) => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const url = userId ? `/api/posts?userId=${userId}` : "/api/posts";
        const response = await axios.get(url);
        setPosts(response.data);
      } catch (err: any) {
        setError(err.message || "Error fetching posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [userId]);

  if (loading) {
    return <div>Loading posts...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      {posts.map((post: Record<string, any>) => (
        <PostItems key={post.id} data={post} userId={userId} />
      ))}
    </>
  );
};

export default PostFeed;
