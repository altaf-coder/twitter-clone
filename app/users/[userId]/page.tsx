"use client";
import { useParams } from "next/navigation";
import { ClipLoader } from "react-spinners";
import Header from "@/components/Header";
import useUser from "@/hooks/useUser";
import UserHero from "@/components/users/UserHero";
import UserBio from "@/components/users/UserBio";
import PostFeed from "@/components/posts/PostFeed";

const UserView = () => {
  type Params = {
    userId: string;
  };

  const params = useParams<Params>();
  const userId = params?.userId;
  const { data: fetchUser, isLoading } = useUser(userId as string);

  if (isLoading || !fetchUser) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="lightblue" size={80} />
      </div>
    );
  }

  return (
    <>
      <Header showBackArrow lable={fetchUser?.name} />
      <UserHero userId={userId as string} />
      <UserBio userId={userId as string} />
      <PostFeed userId={userId} />
    </>
  );
};

export default UserView;
